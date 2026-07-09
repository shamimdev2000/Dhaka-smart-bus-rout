import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import L from "leaflet";
import { DHAKA_CENTER } from "../constants/index.js";

// Fix default marker icon paths (Vite + Leaflet quirk)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const activeIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [30, 46],
  iconAnchor: [15, 46],
  className: "hue-rotate-90",
});

/**
 * Renders a bus route on an OpenStreetMap using react-leaflet:
 * - a polyline connecting stations in order
 * - a marker per station, with a popup showing station info
 * - highlights the "current" station if provided
 */
const RouteMap = ({ stations = [], currentStationId }) => {
  const positions = stations
    .filter((s) => s.station?.location)
    .map((s) => [s.station.location.lat, s.station.location.lng]);

  const center = positions[0] || [DHAKA_CENTER.lat, DHAKA_CENTER.lng];

  return (
    <MapContainer center={center} zoom={13} className="h-full w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {positions.length > 1 && (
        <Polyline positions={positions} pathOptions={{ color: "#2563eb", weight: 4 }} />
      )}

      {stations.map((s, idx) => {
        if (!s.station?.location) return null;
        const isCurrent = s.station._id === currentStationId;
        return (
          <Marker
            key={s.station._id}
            position={[s.station.location.lat, s.station.location.lng]}
            icon={isCurrent ? activeIcon : undefined}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">{s.station.name}</p>
                {s.station.area && <p className="text-gray-500">{s.station.area}</p>}
                <p className="text-xs text-gray-400 mt-1">Stop #{idx + 1}</p>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
};

export default RouteMap;
