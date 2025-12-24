import { useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import {
  userIcon,
  hospitalIcon,
  clinicIcon,
  pharmacyIcon
} from "../utils/leafletIcons";


const API_BASE = import.meta.env.VITE_API_BASE;


export default function HospitalFinder() {
  const [mode, setMode] = useState("auto");
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const getIconByType = (type) => {
  if (type === "hospital") return hospitalIcon;
  if (type === "clinic") return clinicIcon;
  if (type === "pharmacy") return pharmacyIcon;
  return clinicIcon;
};

  // 📍 Auto GPS
  const useMyLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude.toFixed(6));
        setLon(pos.coords.longitude.toFixed(6));
      },
      () => alert("Location permission denied"),
      { enableHighAccuracy: true }
    );
  };

  // 🔍 Fetch hospitals
  const findHospitals = async () => {
    if (!lat || !lon) {
      alert("Location not available");
      return;
    }

    setLoading(true);
    setError("");
    setHospitals([]);

    try {
      const res = await axios.get(`${API_BASE}/nearby-hospitals`, {
        params: { lat, lon, radius_km: 10 }
      });
      setHospitals(res.data);
    } catch {
      setError("Failed to fetch hospitals");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px"
      }}
    >
      <h2 style={{ textAlign: "center" }}>🏥 Hospital Finder</h2>

      {/* Mode select */}
      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <label>
          <input
            type="radio"
            checked={mode === "auto"}
            onChange={() => setMode("auto")}
          />{" "}
          Use My GPS
        </label>

        <label style={{ marginLeft: "15px" }}>
          <input
            type="radio"
            checked={mode === "manual"}
            onChange={() => setMode("manual")}
          />{" "}
          Enter Manually
        </label>
      </div>

      {/* Auto */}
      {mode === "auto" && (
        <div style={{ textAlign: "center", marginBottom: "10px" }}>
          <button onClick={useMyLocation}>📍 Detect My Location</button>
        </div>
      )}

      {/* Manual */}
      {mode === "manual" && (
        <div style={{ textAlign: "center", marginBottom: "10px" }}>
          <input
            placeholder="Latitude"
            value={lat}
            onChange={(e) => setLat(e.target.value)}
            style={{ marginRight: "6px", padding: "6px" }}
          />
          <input
            placeholder="Longitude"
            value={lon}
            onChange={(e) => setLon(e.target.value)}
            style={{ padding: "6px" }}
          />
        </div>
      )}

      {lat && lon && (
        <p style={{ textAlign: "center", fontSize: "13px" }}>
          📍 {lat}, {lon}
        </p>
      )}

      <div style={{ textAlign: "center" }}>
        <button onClick={findHospitals}>Find Nearby Hospitals</button>
      </div>

      {loading && <p>Searching hospitals...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* List */}
      {hospitals.length > 0 && (
        <>
          {/* 🗺️ MAP */}
          <MapContainer
            center={[lat, lon]}
            zoom={13}
            style={{ height: "400px", marginTop: "20px" }}
          >
            <TileLayer
              attribution="© OpenStreetMap"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* User location */}
            <Marker position={[lat, lon]} icon={userIcon}>
              <Popup>You are here</Popup>
            </Marker>

            {/* Hospitals */}
            {hospitals.map((h, i) => (
              <Marker key={i} position={[h.lat, h.lon]} icon={getIconByType(h.type)}>
                <Popup>
                  <strong>{h.name}</strong>
                  <br />
                  Type:{h.type}<br/>
                  {h.distance_km} km away
                </Popup>
              </Marker>
            ))}
            {/* MAP LEGEND */}
        <div
        style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            margin: "15px 0",
            fontSize: "14px"
        }}
        >
        <span>🔴 Hospital</span>
        <span>🔵 Clinic</span>
        <span>🟣 Pharmacy</span>
        <span>📍 You</span>
        </div>
          </MapContainer>
        </>
      )}
    </div>
  );
}
