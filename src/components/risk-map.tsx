import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { levelOf, zones, type RiskZone } from "@/lib/mock-data";
import { RiskBadge, RiskLegend, riskColor } from "@/components/risk-ui";
import { cn } from "@/lib/utils";
import { Activity, CloudRain, Droplets, Mountain, TriangleAlert } from "lucide-react";

const LAYERS = [
  { id: "zones", label: "Risk zones", on: true },
  { id: "roads", label: "Roads & highways", on: true },
  { id: "villages", label: "Villages", on: true },
  { id: "sensors", label: "Sensors", on: true },
  { id: "rain", label: "Rainfall overlay", on: false },
  { id: "terrain", label: "Terrain contours", on: true },
];

const roads = [
  "M2,40 C20,32 34,50 52,44 C70,38 84,52 98,46",
  "M8,78 C26,72 40,60 58,66 C74,72 88,64 98,70",
  "M28,4 C30,22 24,34 34,50 C42,64 38,80 44,96",
];

const villages = [
  { x: 26, y: 34 }, { x: 48, y: 58 }, { x: 62, y: 30 },
  { x: 78, y: 66 }, { x: 34, y: 76 }, { x: 88, y: 34 },
];

const sensors = [
  { x: 20, y: 22 }, { x: 44, y: 46 }, { x: 70, y: 56 }, { x: 84, y: 28 }, { x: 54, y: 80 },
];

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

  return (
    <div className={cn("panel relative overflow-hidden", className)}>
      <div
        className="relative grid-terrain w-full"
        style={{
          height,
          backgroundColor: "oklch(0.965 0.012 200)",
        }}
      >
        {/* soft terrain masses */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <defs>
            <linearGradient id="ridge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.9 0.04 160)" />
              <stop offset="100%" stopColor="oklch(0.94 0.02 220)" />
            </linearGradient>
          </defs>
          <path d="M0,52 C18,34 30,58 48,42 C66,26 80,50 100,36 L100,100 L0,100 Z" fill="url(#ridge)" opacity="0.75" />
          <path d="M0,72 C22,60 38,80 56,68 C74,56 88,74 100,64 L100,100 L0,100 Z" fill="oklch(0.88 0.05 150)" opacity="0.5" />
          {layers["terrain"] &&
            [18, 30, 42, 54, 66, 78].map((y) => (
              <path
                key={y}
                d={`M0,${y} C20,${y - 8} 36,${y + 7} 54,${y - 3} C72,${y - 12} 86,${y + 6} 100,${y - 4}`}
                fill="none"
                stroke="oklch(0.55 0.05 200 / 0.25)"
                strokeWidth="0.25"
              />
            ))}
          {layers["rain"] && (
            <rect width="100" height="100" fill="oklch(0.5 0.13 245 / 0.16)" />
          )}
          {layers["roads"] &&
            roads.map((d) => (
              <path key={d} d={d} fill="none" stroke="oklch(0.35 0.02 260 / 0.55)" strokeWidth="0.7" strokeLinecap="round" />
            ))}
        </svg>

        {layers["villages"] &&
          villages.map((v, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-[3px] bg-foreground/70"
              style={{ left: `${v.x}%`, top: `${v.y}%`, width: 7, height: 7 }}
              title="Village"
            />
          ))}

        {layers["sensors"] &&
          sensors.map((s, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-primary"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              title="Soil moisture sensor"
            >
              <Activity className="size-3.5" />
            </div>
          ))}

        {layers["zones"] &&
          zones.map((z) => {
            const level = levelOf(z.riskScore);
            const active = selected?.id === z.id;
            const size = 18 + (z.riskScore / 100) * 26;
            return (
              <button
                key={z.id}
                onClick={() => setSelected(z)}
                className="absolute -translate-x-1/2 -translate-y-1/2 outline-none"
                style={{ left: `${z.x}%`, top: `${z.y}%` }}
                aria-label={z.name}
              >
                <span className="relative grid place-items-center">
                  <span
                    className="absolute rounded-full"
                    style={{
                      width: size * 2.4,
                      height: size * 2.4,
                      backgroundColor: `color-mix(in oklab, ${riskColor(level)} 18%, transparent)`,
                    }}
                  />
                  {z.riskScore > 80 && (
                    <span
                      className="absolute animate-pulse-ring rounded-full"
                      style={{ width: size, height: size, backgroundColor: riskColor(level) }}
                    />
                  )}
                  <span
                    className={cn(
                      "relative rounded-full ring-2 ring-white transition-transform",
                      active ? "scale-125" : "hover:scale-110",
                    )}
                    style={{ width: size, height: size, backgroundColor: riskColor(level) }}
                  />
                </span>
              </button>
            );
          })}

        {showLayers && (
          <div className="absolute left-4 top-4 w-[190px] rounded-2xl border border-border/70 bg-card/95 p-3 shadow-card backdrop-blur">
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
          <div className="absolute bottom-4 right-4 w-[290px] animate-rise rounded-2xl border border-border/70 bg-card/97 p-4 shadow-lift backdrop-blur">
            <RiskBadge level={levelOf(selected.riskScore)} />
            <h3 className="mt-2 text-base font-bold leading-snug">{selected.name}</h3>
            <p className="text-xs text-muted-foreground">
              {selected.district}, {selected.state}
            </p>

            <div className="mt-3 flex items-end justify-between rounded-xl bg-muted/70 px-3 py-2">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Risk score
                </div>
                <div className="num text-2xl font-bold" style={{ color: riskColor(levelOf(selected.riskScore)) }}>
                  {selected.riskScore}
                  <span className="text-sm text-muted-foreground">/100</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Probability
                </div>
                <div className="num text-lg font-bold">{Math.round(selected.probability * 100)}%</div>
              </div>
            </div>

            <dl className="mt-3 space-y-1.5 text-xs">
              <Row icon={<CloudRain className="size-3.5" />} label="Rainfall (24h)" value={`${selected.rainfall} mm`} />
              <Row icon={<Droplets className="size-3.5" />} label="Soil moisture" value={`${selected.soilMoisture}%`} />
              <Row icon={<Mountain className="size-3.5" />} label="Slope" value={`${selected.slope}°`} />
            </dl>

            {selected.riskScore > 60 && (
              <p className="mt-3 flex gap-2 rounded-xl bg-risk-very-high/10 p-2 text-[11px] leading-relaxed text-risk-very-high">
                <TriangleAlert className="mt-0.5 size-3.5 shrink-0" />
                Heavy rainfall detected · soil saturation rising · {selected.road.toLowerCase()} road status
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
          ● landslide zone · ▲ sensor · ▪ village · — road
        </span>
      </div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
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
