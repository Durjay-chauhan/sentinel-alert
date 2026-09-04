import { CircleMarker, MapContainer, Marker, Popup, TileLayer, Tooltip } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { levelOf, zones, type RiskZone } from "@/lib/mock-data";
import { riskColor } from "@/components/risk-ui";

const sensors = zones.flatMap((z, i) => [
  { id: `${z.id}-s1`, lat: z.lat + 0.09, lng: z.lng + 0.12, zone: z.name },
  ...(i % 2 === 0 ? [{ id: `${z.id}-s2`, lat: z.lat - 0.11, lng: z.lng - 0.08, zone: z.name }] : []),
]);

const villages = zones.map((z) => ({
  id: `${z.id}-v`,
  lat: z.lat - 0.06,
  lng: z.lng + 0.07,
  name: `${z.district} settlement`,
  people: z.population,
}));

const sensorIcon = L.divIcon({
  className: "",
  html: `<span style="display:block;width:10px;height:10px;border:2px solid white;border-radius:2px;background:var(--primary);box-shadow:0 1px 4px rgba(0,0,0,.4)"></span>`,
  iconSize: [10, 10],
});

const villageIcon = L.divIcon({
  className: "",
  html: `<span style="display:block;width:8px;height:8px;border-radius:9999px;background:var(--foreground);opacity:.7;border:1.5px solid white"></span>`,
  iconSize: [8, 8],
});

export default function IndiaMap({
  layers,
  isDark,
  onSelect,
  selectedId,
}: {
  layers: Record<string, boolean>;
  isDark: boolean;
  onSelect: (z: RiskZone) => void;
  selectedId?: string | undefined;
}) {
  const tiles = isDark
    ? {
        url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        attr: "&copy; OpenStreetMap &copy; CARTO",
      }
    : layers["terrain"]
      ? {
          url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
          attr: "&copy; OpenStreetMap, SRTM | OpenTopoMap",
        }
      : {
          url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
          attr: "&copy; OpenStreetMap &copy; CARTO",
        };

  return (
    <MapContainer
      center={[26.0, 92.3]}
      zoom={6}
      minZoom={4}
      scrollWheelZoom
      className="size-full"
      style={{ background: "var(--muted)" }}
    >
      <TileLayer key={tiles.url} url={tiles.url} attribution={tiles.attr} />

      {layers["rain"] && (
        <TileLayer
          url="https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=demo"
          opacity={0.5}
        />
      )}

      {layers["villages"] &&
        villages.map((v) => (
          <Marker key={v.id} position={[v.lat, v.lng]} icon={villageIcon}>
            <Tooltip>
              {v.name} · {v.people.toLocaleString()} people
            </Tooltip>
          </Marker>
        ))}

      {layers["sensors"] &&
        sensors.map((s) => (
          <Marker key={s.id} position={[s.lat, s.lng]} icon={sensorIcon}>
            <Tooltip>Soil moisture sensor · {s.zone}</Tooltip>
          </Marker>
        ))}

      {layers["zones"] &&
        zones.map((z) => {
          const level = levelOf(z.riskScore);
          const color = riskColor(level);
          const active = selectedId === z.id;
          return (
            <CircleMarker
              key={z.id}
              center={[z.lat, z.lng]}
              radius={8 + (z.riskScore / 100) * 14}
              pathOptions={{
                color: "#ffffff",
                weight: active ? 3 : 1.5,
                fillColor: color,
                fillOpacity: 0.75,
              }}
              eventHandlers={{ click: () => onSelect(z) }}
            >
              <Tooltip direction="top">
                {z.name} · {z.riskScore}/100
              </Tooltip>
              <Popup>
                <strong>{z.name}</strong>
                <br />
                {z.district}, {z.state}
                <br />
                Risk {z.riskScore}/100 · {z.rainfall} mm rain
              </Popup>
            </CircleMarker>
          );
        })}
    </MapContainer>
  );
}
