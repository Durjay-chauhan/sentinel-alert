import { CircleAlert, Ban, TriangleAlert, CheckCircle2, Users, Route as RouteIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { levelOf, zones, type RiskZone } from "@/lib/mock-data";
import { riskColor } from "@/components/risk-ui";

export const HIGHWAY: Record<string, string> = {
  z1: "NH-10 (Siliguri–Gangtok)",
  z2: "NH-37 Tamenglong link",
  z3: "NH-6 Sohra corridor",
  z4: "NH-313 Dibang cutting",
  z5: "NH-2 Kohima bypass",
  z6: "NH-306 Aizawl south",
  z7: "NH-27 Haflong stretch",
  z8: "NH-150 Ukhrul road",
  z9: "NH-10 Gangtok north",
  z10: "NH-217 Tura belt",
};

export const ROAD_STYLE = {
  Blocked: { icon: Ban, token: "var(--risk-critical)", text: "BLOCKED" },
  "Partially blocked": { icon: CircleAlert, token: "var(--risk-very-high)", text: "PARTIALLY BLOCKED" },
  "At risk": { icon: TriangleAlert, token: "var(--risk-high)", text: "AT RISK" },
  Open: { icon: CheckCircle2, token: "var(--risk-low)", text: "OPEN" },
} as const;

export function peopleAffected(z: RiskZone) {
  const factor =
    z.road === "Blocked" ? 1 : z.road === "Partially blocked" ? 0.6 : z.road === "At risk" ? 0.35 : 0.05;
  return Math.round(z.population * factor);
}

function Item({ z }: { z: RiskZone }) {
  const s = ROAD_STYLE[z.road];
  const Icon = s.icon;
  return (
    <span className="flex shrink-0 items-center gap-2 px-4 text-xs">
      <Icon className="size-4 shrink-0" style={{ color: s.token }} />
      <span className="font-semibold">{HIGHWAY[z.id] ?? z.name}</span>
      <span
        className="rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-wide"
        style={{ backgroundColor: `${s.token}1f`, color: s.token }}
      >
        {s.text}
      </span>
      <span className="text-muted-foreground">
        {z.district} · {peopleAffected(z).toLocaleString()} people at risk
      </span>
      <span className="text-border">|</span>
    </span>
  );
}

export function RoadTicker() {
  const ordered = [...zones].sort((a, b) => b.riskScore - a.riskScore);
  const blocked = ordered.filter((z) => z.road === "Blocked" || z.road === "Partially blocked");
  const atRisk = ordered.filter((z) => z.road === "At risk");
  const totalPeople = ordered.reduce((n, z) => n + peopleAffected(z), 0);

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-border/70 px-4 py-2.5">
        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-2 animate-ping rounded-full bg-risk-critical opacity-70" />
            <span className="inline-flex size-2 rounded-full bg-risk-critical" />
          </span>
          Live road & highway status
        </span>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <RouteIcon className="size-3.5" />
          {blocked.length} blocked · {atRisk.length} at risk
        </span>
        <span className="flex items-center gap-1.5 text-xs font-semibold text-risk-very-high">
          <Users className="size-3.5" />
          {totalPeople.toLocaleString()} people affected
        </span>
        <Link to="/priority" className="ml-auto text-xs font-semibold text-primary hover:underline">
          Response priorities
        </Link>
      </div>

      <div className="group relative flex overflow-hidden py-2.5">
        <div className="flex animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
          {ordered.map((z) => (
            <Item key={z.id} z={z} />
          ))}
        </div>
        <div
          aria-hidden
          className="flex animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]"
        >
          {ordered.map((z) => (
            <Item key={`dup-${z.id}`} z={z} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function RoadStatusPanel() {
  const ordered = [...zones].sort((a, b) => b.riskScore - a.riskScore);
  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold">Road & highway blockages</h2>
        <span className="text-xs text-muted-foreground">people at risk per corridor</span>
      </div>
      <div className="mt-4 space-y-2">
        {ordered.map((z) => {
          const s = ROAD_STYLE[z.road];
          const level = levelOf(z.riskScore);
          return (
            <div
              key={z.id}
              className="flex items-center gap-3 rounded-xl border border-border/70 p-3 text-sm"
            >
              <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: s.token }} />
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold">{HIGHWAY[z.id] ?? z.name}</div>
                <div className="text-[11px] text-muted-foreground">
                  {z.district}, {z.state} · risk {z.riskScore}/100
                </div>
              </div>
              <span
                className="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold"
                style={{ backgroundColor: `${s.token}1f`, color: s.token }}
              >
                {s.text}
              </span>
              <span
                className="num w-24 shrink-0 text-right text-sm font-bold"
                style={{ color: riskColor(level) }}
              >
                {peopleAffected(z).toLocaleString()}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
