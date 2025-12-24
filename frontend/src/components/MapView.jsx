import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapView({ center, hospitals }) {
  if (!center) return null;

  return (
    <MapContainer center={center} zoom={13} style={{ height: "400px" }}>
      <TileLayer
        attribution="© OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={center}>
        <Popup>You are here</Popup>
      </Marker>

      {hospitals.map((h, idx) => (
        <Marker key={idx} position={[h.lat, h.lon]}>
          <Popup>
            <strong>{h.name}</strong>
            <br />
            {h.distance_km.toFixed(2)} km away
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
