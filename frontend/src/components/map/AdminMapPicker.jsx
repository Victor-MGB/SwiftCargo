import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import { Search, MapPin } from "lucide-react";

const markerIcon = L.divIcon({
  className: "",
  html: `<div style="width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#20372D;border:3px solid #FBF9F3;box-shadow:0 4px 10px rgba(28,25,23,0.35)"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 22],
  popupAnchor: [0, -20],
});

function ClickHandler({ onPick }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function FlyToPosition({ position }) {
  const map = useMap();
  if (position) map.flyTo(position, 13);
  return null;
}

async function searchLocation(query) {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`
  );
  return res.json();
}

// onChange receives { lat, lng, label }
export default function AdminMapPicker({ initialPosition, onChange }) {
  const [position, setPosition] = useState(initialPosition || [6.5244, 3.3792]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    try {
      const data = await searchLocation(query);
      setResults(data);
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  }

  function selectResult(result) {
    const lat = parseFloat(result.lat);
    const lng = parseFloat(result.lon);
    setPosition([lat, lng]);
    setResults([]);
    setQuery(result.display_name);
    onChange({ lat, lng, label: result.display_name.split(",").slice(0, 2).join(",") });
  }

  function handleMapClick(lat, lng) {
    setPosition([lat, lng]);
    onChange({ lat, lng, label: query || `${lat.toFixed(4)}, ${lng.toFixed(4)}` });
  }

  return (
    <div>
      <form onSubmit={handleSearch} className="relative mb-3">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-inkSoft" />
        <input
          className="input pl-9"
          placeholder="Search a city, street, or landmark…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {searching && <span className="mt-1 block text-xs text-inkSoft">Searching…</span>}

        {results.length > 0 && (
          <ul className="absolute z-[1000] mt-1 w-full overflow-hidden rounded-input border border-line bg-cream shadow-lift">
            {results.map((r) => (
              <li key={r.place_id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => selectResult(r)}
                  className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-sm hover:bg-paper"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-ember" />
                  {r.display_name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>

      <div className="overflow-hidden rounded-card border border-line shadow-soft">
        <MapContainer center={position} zoom={12} style={{ height: "300px", width: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position} icon={markerIcon} />
          <ClickHandler onPick={handleMapClick} />
          <FlyToPosition position={position} />
        </MapContainer>
      </div>
      <p className="mt-2 text-xs text-inkSoft">Search above, or click anywhere on the map to pin the location.</p>
    </div>
  );
}
