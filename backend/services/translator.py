from deep_translator import GoogleTranslator

def translate_text(text: str, source="auto", target="en"):
    if not text:
        return text
    try:
        return GoogleTranslator(source=source, target=target).translate(text)
    except Exception:
        return text
