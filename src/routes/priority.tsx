import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Ambulance, Hospital, Route as RouteIcon, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RiskBadge, riskColor } from "@/components/risk-ui";
import { levelOf, zones } from "@/lib/mock-data";
import { HIGHWAY, ROAD_STYLE, peopleAffected } from "@/components/road-ticker";

export const Route = createFileRoute("/priority")({
  head: () => ({
    meta: [
      { title: "Emergency Priority — LandslideGuard NER" },
      {
        name: "description",
        content:
          "Rank landslide incidents by risk score, affected population and road status so response teams are dispatched where they matter most.",
      },
      { property: "og:title", content: "Emergency Priority — LandslideGuard NER" },
      {
        property: "og:description",
        content: "P1–P4 emergency prioritisation with population impact, road status and response distances.",
      },
    ],
  }),
  component: PriorityPage,
});

function priorityOf(score: number) {
  if (score > 80) return "P1";
  if (score > 60) return "P2";
  if (score > 40) return "P3";
  return "P4";
}

function PriorityPage() {
  const ranked = [...zones].sort((a, b) => b.riskScore - a.riskScore);
  const [selected, setSelected] = useState(ranked[0]!);

  return (
    <AppShell
      title="Emergency priority"
      subtitle="Incidents ranked by risk, population impact and road connectivity"
    >
      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <div className="panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-left text-[11px] uppercase tracking-widest text-muted-foreground">
                  <th className="px-4 py-3 font-semibold">Priority</th>
                  <th className="px-4 py-3 font-semibold">Zone</th>
                  <th className="px-4 py-3 font-semibold">Highway / road</th>
                  <th className="px-4 py-3 font-semibold">Score</th>
                  <th className="px-4 py-3 font-semibold">Population</th>
                  <th className="px-4 py-3 font-semibold">People at risk</th>
                  <th className="px-4 py-3 font-semibold">Road status</th>
                </tr>
              </thead>
              <tbody>
                {ranked.map((z) => {
                  const level = levelOf(z.riskScore);
                  const active = selected.id === z.id;
                  return (
                    <tr
                      key={z.id}
                      onClick={() => setSelected(z)}
                      className={`cursor-pointer border-b border-border/60 transition-colors ${active ? "bg-accent/60" : "hover:bg-muted/50"}`}
                    >
                      <td className="px-4 py-3">
                        <span
                          className="num rounded-lg px-2 py-1 text-xs font-bold"
                          style={{
                            color: riskColor(level),
                            backgroundColor: `color-mix(in oklab, ${riskColor(level)} 14%, transparent)`,
                          }}
                        >
                          {priorityOf(z.riskScore)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold">{z.name}</div>
                        <div className="text-[11px] text-muted-foreground">{z.state}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          <RouteIcon className="size-3.5 text-muted-foreground" />
                          {HIGHWAY[z.id] ?? "Local road"}
                        </div>
                      </td>
                      <td className="num px-4 py-3 font-bold" style={{ color: riskColor(level) }}>
                        {z.riskScore}
                      </td>
                      <td className="num px-4 py-3">{z.population.toLocaleString("en-IN")}</td>
                      <td
                        className="num px-4 py-3 font-semibold"
                        style={{ color: ROAD_STYLE[z.road].token }}
                      >
                        {peopleAffected(z).toLocaleString("en-IN")}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="rounded-md px-2 py-0.5 text-[10px] font-bold"
                          style={{
                            color: ROAD_STYLE[z.road].token,
                            backgroundColor: `color-mix(in oklab, ${ROAD_STYLE[z.road].token} 14%, transparent)`,
                          }}
                        >
                          {ROAD_STYLE[z.road].text}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel h-fit p-6">
          <RiskBadge level={levelOf(selected.riskScore)} />
          <h2 className="mt-2 text-lg font-bold">{selected.name}</h2>
          <p className="text-xs text-muted-foreground">
            {selected.district}, {selected.state}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Metric label="Risk score" value={`${selected.riskScore}/100`} />
            <Metric label="Probability" value={`${Math.round(selected.probability * 100)}%`} />
            <Metric
              label="Population affected"
              value={selected.population.toLocaleString("en-IN")}
              icon={<Users className="size-3.5" />}
            />
            <Metric
              label="People at risk"
              value={peopleAffected(selected).toLocaleString("en-IN")}
              icon={<Users className="size-3.5" />}
            />
            <Metric label="Nearest hospital" value="8.2 km" icon={<Hospital className="size-3.5" />} />
            <Metric label="Response team" value="4.6 km" icon={<Ambulance className="size-3.5" />} />
          </div>

          <div className="mt-4 rounded-xl border border-border/70 p-4">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              <RouteIcon className="size-3.5" /> Highway / road affected
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold">{HIGHWAY[selected.id] ?? "Local road"}</span>
              <span
                className="rounded-md px-2 py-0.5 text-[10px] font-bold"
                style={{
                  color: ROAD_STYLE[selected.road].token,
                  backgroundColor: `color-mix(in oklab, ${ROAD_STYLE[selected.road].token} 14%, transparent)`,
                }}
              >
                {ROAD_STYLE[selected.road].text}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {selected.road === "Blocked"
                ? "Carriageway impassable — divert traffic and dispatch clearance machinery immediately."
                : selected.road === "Partially blocked"
                  ? "Single-lane movement only — convoy control and debris clearance required."
                  : selected.road === "At risk"
                    ? "Slope instability near the alignment — keep patrol units on standby."
                    : "Corridor open — routine monitoring during rainfall spells."}
            </p>
          </div>

          <div className="mt-5 space-y-2">
            <button
              onClick={() => toast.success(`Response team assigned to ${selected.district}`)}
              className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Assign response team
            </button>
            <button
              onClick={() =>
                toast.warning(`Warning issued for ${selected.district}`, {
                  description: `Risk ${selected.riskScore}/100 · SMS + app push dispatched to residents.`,
                })
              }
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-accent"
            >
              Issue public warning
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Metric({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-muted/60 p-3">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="num mt-1 text-sm font-bold">{value}</div>
    </div>
  );
}
