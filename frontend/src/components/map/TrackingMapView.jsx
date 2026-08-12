import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const markerIcon = L.divIcon({
  className: "",
  html: `<div style="width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#E4572E;border:3px solid #FBF9F3;box-shadow:0 4px 10px rgba(28,25,23,0.35)"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 22],
  popupAnchor: [0, -20],
});

// location: { lat, lng, label, statusNote, updatedAt } | null
export default function TrackingMapView({ location }) {
  if (!location) {
    return (
      <div className="dot-grid flex h-72 items-center justify-center rounded-card border border-dashed border-lineDark bg-paper/60 text-sm text-inkSoft">
        No approved location yet — check back once our team updates this shipment.
      </div>
    );
  }

  const position = [location.lat, location.lng];

  return (
    <div className="overflow-hidden rounded-card border border-line shadow-soft">
      <MapContainer center={position} zoom={12} scrollWheelZoom={false} style={{ height: "300px", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={markerIcon}>
          <Popup>
            <strong className="font-display">{location.label}</strong>
            {location.statusNote && <div className="mt-1 text-xs">{location.statusNote}</div>}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
