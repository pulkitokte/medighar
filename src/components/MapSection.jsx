import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "./MapSection.css";

const defaultPosition = [22.7196, 75.8577]; // Indore default

// Pharmacy Icon
const pharmacyIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/1048/1048946.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

// Auto-center map when location updates
function MapAutoCenter({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView(position, 15);
      map.invalidateSize(); // 🟢 Fix rendering bug
    }
  }, [position]);
  return null;
}

export default function MapSection({ onPharmacySelect = () => {} }) {
  const [userLocation, setUserLocation] = useState(null);
  const [pharmacies, setPharmacies] = useState([]);
  const [selected, setSelected] = useState(null);

  // Get current location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
      () => console.log("Location permission denied")
    );
  }, []);

  // Dummy data
  useEffect(() => {
    setPharmacies([
      { id: 1, name: "Apollo Pharmacy", lat: 22.722, lng: 75.855, rating: 4.4 },
      {
        id: 2,
        name: "MedPlus Pharmacy",
        lat: 22.721,
        lng: 75.862,
        rating: 4.1,
      },
      {
        id: 3,
        name: "Wellness Forever",
        lat: 22.718,
        lng: 75.859,
        rating: 4.7,
      },
    ]);
  }, []);

  return (
    <section className="leaflet-map-section">
      <div className="map-wrapper">
        {/* MAIN MAP */}
        <MapContainer
          center={userLocation || defaultPosition}
          zoom={13}
          scrollWheelZoom={true}
          className="leaflet-map"
          whenReady={(map) => {
            setTimeout(() => map.target.invalidateSize(), 300); // 🟢 Fix auto resize
          }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {userLocation && (
            <Marker position={userLocation}>
              <Popup>You are here</Popup>
            </Marker>
          )}

          {pharmacies.map((p) => (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={pharmacyIcon}
              eventHandlers={{
                click: () => {
                  setSelected(p);
                  onPharmacySelect(p);
                },
              }}
            >
              <Popup>
                <strong>{p.name}</strong>
                <br />⭐ {p.rating}
                <br />
                <button
                  className="popup-order-button"
                  onClick={() => onPharmacySelect(p)}
                >
                  Order here
                </button>
              </Popup>
            </Marker>
          ))}

          <MapAutoCenter position={userLocation} />
        </MapContainer>

        {/* RIGHT OVERLAY SIDEBAR */}
        <div className="pharmacy-sidebar">
          <h3>Nearby Pharmacies</h3>
          <div className="pharmacy-list">
            {pharmacies.map((p) => (
              <div
                key={p.id}
                className={`pharmacy-card ${
                  selected?.id === p.id ? "active" : ""
                }`}
                onClick={() => {
                  setSelected(p);
                  onPharmacySelect(p);
                  document
                    .getElementById("order-section")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <h4>{p.name}</h4>
                <p>⭐ {p.rating}</p>

                <button
                  className="sidebar-order-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(p);
                    onPharmacySelect(p);
                    document
                      .getElementById("order-section")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Order Now →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
