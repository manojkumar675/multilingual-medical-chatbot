from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from services.geo import geocode_address
from services.hospitals import find_nearby_hospitals
from services.chat import medical_chat
from fastapi.staticfiles import StaticFiles
from services.tts import generate_tts

app = FastAPI(title="Medical Assistant API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "API running"}

@app.get("/geocode")
def geocode(address: str):
    return geocode_address(address)

@app.get("/nearby-hospitals")
def nearby(lat: float, lon: float, radius_km: int = 10):
    return find_nearby_hospitals(lat, lon, radius_km)

@app.post("/chat")
def chat(payload: dict):
    return medical_chat(payload)

app.mount("/audio", StaticFiles(directory="audio"), name="audio")
@app.post("/speak")
def speak(payload: dict):
    text = payload.get("text", "")
    lang = payload.get("lang", "en")

    if not text:
        return {"error": "No text provided"}

    filename = generate_tts(text, lang)
    return {
        "audio_url": f"/audio/{filename}"
    }
# ---------------- FRONTEND (React build) ----------------
app.mount("/", StaticFiles(directory="static", html=True), name="static")

