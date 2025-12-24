import pandas as pd
from geopy.distance import geodesic
import math

HOSPITALS_CSV = "data/hospitals.csv"


def safe_float(val):
    try:
        if val is None or pd.isna(val):
            return None
        f = float(val)
        if math.isnan(f) or math.isinf(f):
            return None
        return f
    except:
        return None


def clean_name(name):
    if name is None:
        return "Unnamed Medical Facility"

    name_str = str(name).strip()
    if name_str == "" or name_str.lower() == "nan":
        return "Unnamed Medical Facility"

    return name_str


def normalize_type(amenity, name):
    """
    Determine facility type using amenity + name fallback
    """
    text = ""

    if amenity and not pd.isna(amenity):
        text += str(amenity).lower() + " "

    if name and not pd.isna(name):
        text += str(name).lower()

    if "pharmacy" in text or "medical" in text or "medicals" in text:
        return "pharmacy"

    if "clinic" in text or "diagnostic" in text:
        return "clinic"

    if "hospital" in text or "nursing home" in text:
        return "hospital"

    return "other"



def find_nearby_hospitals(lat: float, lon: float, radius_km: int):
    df = pd.read_csv(HOSPITALS_CSV)

    # Normalize coordinates
    df["lat"] = pd.to_numeric(df.get("lat"), errors="coerce")
    df["lon"] = pd.to_numeric(df.get("lon"), errors="coerce")

    df = df.dropna(subset=["lat", "lon"])

    records = []

    for _, row in df.iterrows():
        lat_h = safe_float(row.get("lat"))
        lon_h = safe_float(row.get("lon"))

        if lat_h is None or lon_h is None:
            continue

        try:
            dist = geodesic((lat, lon), (lat_h, lon_h)).km
        except:
            continue

        dist = safe_float(dist)
        if dist is None or dist > radius_km:
            continue

        record = {
            "name": clean_name(row.get("name")),
            "lat": lat_h,
            "lon": lon_h,
            "distance_km": round(dist, 2),

            # 🔑 THIS IS THE KEY ADDITION
            "type": normalize_type(row.get("amenity"), row.get("name"))
        }

        records.append(record)

    return records
