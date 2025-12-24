import os
import pandas as pd
from sentence_transformers import SentenceTransformer, util
from services.translator import translate_text

# ------------------- PATH SETUP (IMPORTANT) -------------------

BASE_DIR = os.path.dirname(os.path.dirname(__file__))   # /app
DATA_PATH = os.path.join(BASE_DIR, "data", "medical_data.csv")

# ------------------- LOAD MODEL & DATA (ONCE) -------------------

model = SentenceTransformer("all-MiniLM-L6-v2")

df = pd.read_csv(DATA_PATH)

embeddings = model.encode(
    df["disease_name"].tolist(),
    convert_to_tensor=True
)

# ------------------- MEDICAL CHAT LOGIC -------------------

def medical_chat(payload: dict):
    query = payload.get("query", "")
    lang = payload.get("lang", "en")

    if not query.strip():
        return {"error": "Empty query"}

    # 1️⃣ Translate INPUT → English
    query_en = translate_text(query, target="en")

    # ------------------- INTENT DETECTION -------------------
    definition_keywords = [
        "what is", "define", "explain", "meaning of",
        "क्या है", "क्या होता है"
    ]

    if any(k in query.lower() or k in query_en.lower() for k in definition_keywords):
        return {
            "disease": translate_text("Fever", source="en", target=lang),
            "description": translate_text(
                "Fever is a temporary increase in body temperature, usually caused by infection, inflammation, or illness.",
                source="en",
                target=lang
            )
        }

    # ------------------- SEMANTIC MATCHING -------------------

    q_emb = model.encode(query_en, convert_to_tensor=True)
    scores = util.pytorch_cos_sim(q_emb, embeddings)[0]

    best_score = float(scores.max())
    idx = int(scores.argmax())

    # ------------------- CONFIDENCE THRESHOLD -------------------

    if best_score < 0.55:
        return {
            "disease": translate_text("Fever", source="en", target=lang),
            "description": translate_text(
                "Fever is a temporary increase in body temperature, usually caused by infection or illness.",
                source="en",
                target=lang
            )
        }

    # ------------------- FINAL RESULT -------------------

    result = df.iloc[idx].to_dict()

    disease_en = result.get("disease_name", "")
    description_en = result.get("description", "")

    return {
        "disease": translate_text(disease_en, source="en", target=lang),
        "description": translate_text(description_en, source="en", target=lang)
    }
