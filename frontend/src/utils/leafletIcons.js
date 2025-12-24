import L from "leaflet";

// Fix default Leaflet icon path issue
import iconShadow from "leaflet/dist/images/marker-shadow.png";

// -------- USER LOCATION (WHITE / BLUE) --------
export const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/64/64113.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
  shadowUrl: iconShadow,
  shadowSize: [41, 41]
});

// -------- HOSPITAL (RED) --------
export const hospitalIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
  shadowUrl: iconShadow,
  shadowSize: [41, 41]
});

// -------- CLINIC (BLUE) --------
export const clinicIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
  shadowUrl: iconShadow,
  shadowSize: [41, 41]
});

// -------- PHARMACY (GREEN) --------
export const pharmacyIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
  shadowUrl: iconShadow,
  shadowSize: [41, 41]
});
