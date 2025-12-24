from geopy.geocoders import Nominatim

geolocator = Nominatim(user_agent="medical-app")

def geocode_address(address: str):
    loc = geolocator.geocode(address)
    if not loc:
        return {"error": "Address not found"}
    return {
        "latitude": loc.latitude,
        "longitude": loc.longitude
    }
