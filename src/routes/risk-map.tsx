import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RiskMap } from "@/components/risk-map";
import { RiskBadge, riskColor } from "@/components/risk-ui";
import { levelOf, zones } from "@/lib/mock-data";

export const Route = createFileRoute("/risk-map")({
  head: () => ({
    meta: [
      { title: "GIS Risk Map — LandslideGuard NER" },
      {
        name: "description",
        content:
          "Interactive GIS landslide risk map for North East India with toggleable layers for zones, roads, villages, sensors and terrain.",
      },
      { property: "og:title", content: "GIS Risk Map — LandslideGuard NER" },
      {
        property: "og:description",
        content: "Explore live landslide risk zones, roads, villages and sensor coverage across NER districts.",
      },
    ],
  }),
  component: RiskMapPage,
});

function RiskMapPage() {
  const [q, setQ] = useState("");
  const list = zones
    .filter((z) => `${z.name} ${z.district} ${z.state}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => b.riskScore - a.riskScore);

  return (
    <AppShell
      title="GIS risk map"
      subtitle="Zone-level landslide risk with terrain, road and sensor layers"
    >
      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <RiskMap height="clamp(460px, 66vh, 720px)" />

        <div className="panel flex max-h-[720px] flex-col p-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search zone, district or state"
              className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="mt-4 space-y-2 overflow-y-auto pr-1">
            {list.map((z) => {
              const level = levelOf(z.riskScore);
              return (
                <div key={z.id} className="rounded-xl border border-border/70 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{z.name}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {z.district}, {z.state}
                      </div>
                    </div>
                    <span className="num text-lg font-bold" style={{ color: riskColor(level) }}>
                      {z.riskScore}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <RiskBadge level={level} size="sm" />
                    <span className="text-[11px] text-muted-foreground">
                      {z.rainfall} mm · {z.soilMoisture}% soil · {z.slope}°
                    </span>
                  </div>
                </div>
              );
            })}
            {list.length === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">No zone matches “{q}”.</p>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
