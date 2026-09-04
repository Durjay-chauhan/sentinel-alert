import { lazy, Suspense, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { levelOf, zones, type RiskZone } from "@/lib/mock-data";
import { RiskBadge, RiskLegend, riskColor } from "@/components/risk-ui";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/use-theme";
import { CloudRain, Droplets, Mountain, TriangleAlert } from "lucide-react";

const IndiaMap = lazy(() => import("@/components/india-map"));

const LAYERS = [
  { id: "zones", label: "Risk zones", on: true },
  { id: "villages", label: "Villages", on: true },
  { id: "sensors", label: "Sensors", on: true },
  { id: "rain", label: "Rainfall overlay", on: false },
  { id: "terrain", label: "Topographic terrain", on: false },
];

function MapSkeleton() {
  return (
    <div className="grid size-full place-items-center bg-muted/60 text-xs text-muted-foreground">
      Loading map of India…
    </div>
  );
}

export function RiskMap({
  className,
  height = "clamp(420px, 56vh, 640px)",
  showLayers = true,
}: {
  className?: string;
  height?: string;
  showLayers?: boolean;
}) {
  const [layers, setLayers] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(LAYERS.map((l) => [l.id, l.on])),
  );
  const [selected, setSelected] = useState<RiskZone | null>(zones[0] ?? null);
  const { isDark } = useTheme();

  return (
    <div className={cn("panel relative overflow-hidden", className)}>
      <div className="relative w-full" style={{ height }}>
        <ClientOnly fallback={<MapSkeleton />}>
          <Suspense fallback={<MapSkeleton />}>
            <IndiaMap
              layers={layers}
              isDark={isDark}
              onSelect={setSelected}
              selectedId={selected?.id}
            />
          </Suspense>
        </ClientOnly>

        {showLayers && (
          <div className="pointer-events-auto absolute left-4 top-4 z-[500] w-[190px] rounded-2xl border border-border/70 bg-card/95 p-3 shadow-card backdrop-blur">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
              Layers
            </div>
            <div className="space-y-1.5">
              {LAYERS.map((l) => (
                <label key={l.id} className="flex cursor-pointer items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={layers[l.id]}
                    onChange={(e) => setLayers((p) => ({ ...p, [l.id]: e.target.checked }))}
                    className="size-3.5 accent-[var(--primary)]"
                  />
                  <span className="text-foreground/80">{l.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {selected && (
          <div className="absolute bottom-4 right-4 z-[500] w-[290px] animate-rise rounded-2xl border border-border/70 bg-card/97 p-4 shadow-lift backdrop-blur">
            <RiskBadge level={levelOf(selected.riskScore)} />
            <h3 className="mt-2 text-base font-bold leading-snug">{selected.name}</h3>
            <p className="text-xs text-muted-foreground">
              {selected.district}, {selected.state} · {selected.lat.toFixed(2)}°N,{" "}
              {selected.lng.toFixed(2)}°E
            </p>

            <div className="mt-3 flex items-end justify-between rounded-xl bg-muted/70 px-3 py-2">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Risk score
                </div>
                <div
                  className="num text-2xl font-bold"
                  style={{ color: riskColor(levelOf(selected.riskScore)) }}
                >
                  {selected.riskScore}
                  <span className="text-sm text-muted-foreground">/100</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Probability
                </div>
                <div className="num text-lg font-bold">
                  {Math.round(selected.probability * 100)}%
                </div>
              </div>
            </div>

            <dl className="mt-3 space-y-1.5 text-xs">
              <Row
                icon={<CloudRain className="size-3.5" />}
                label="Rainfall (24h)"
                value={`${selected.rainfall} mm`}
              />
              <Row
                icon={<Droplets className="size-3.5" />}
                label="Soil moisture"
                value={`${selected.soilMoisture}%`}
              />
              <Row
                icon={<Mountain className="size-3.5" />}
                label="Slope"
                value={`${selected.slope}°`}
              />
            </dl>

            {selected.riskScore > 60 && (
              <p className="mt-3 flex gap-2 rounded-xl bg-risk-very-high/10 p-2 text-[11px] leading-relaxed text-risk-very-high">
                <TriangleAlert className="mt-0.5 size-3.5 shrink-0" />
                Heavy rainfall detected · soil saturation rising · {selected.road.toLowerCase()} road
                status
              </p>
            )}

            <div className="mt-3 flex gap-2">
              <Link
                to="/ai-risk"
                className="flex-1 rounded-xl bg-primary px-3 py-2 text-center text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                AI analysis
              </Link>
              <Link
                to="/alerts"
                className="flex-1 rounded-xl border border-border px-3 py-2 text-center text-xs font-semibold transition-colors hover:bg-accent"
              >
                Issue alert
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 px-4 py-3">
        <RiskLegend />
        <span className="text-[11px] text-muted-foreground">
          ● landslide zone · ▪ sensor · • village · OpenStreetMap basemap
        </span>
      </div>
    </div>
  );
}

function Row({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-1.5 text-muted-foreground">
        {icon}
        {label}
      </span>
      <span className="num font-semibold">{value}</span>
    </div>
  );
}
