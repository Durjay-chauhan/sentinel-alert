import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight, CloudRain, Droplets, Radio, TriangleAlert } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RiskMap } from "@/components/risk-map";
import { RoadStatusPanel, RoadTicker } from "@/components/road-ticker";
import { RiskBadge, riskColor } from "@/components/risk-ui";
import { alerts, forecast, levelOf, riskTrend, stats, zones } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LandslideGuard NER — Live Landslide Risk Command Center" },
      {
        name: "description",
        content:
          "AI-powered landslide early warning for North East India: real-time risk scores from rainfall, soil moisture, terrain and citizen reports.",
      },
      { property: "og:title", content: "LandslideGuard NER — Live Landslide Risk Command Center" },
      {
        property: "og:description",
        content:
          "Predict. Warn. Protect. Real-time landslide risk scoring, GIS heatmaps and emergency prioritisation for NER districts.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const top = [...zones].sort((a, b) => b.riskScore - a.riskScore).slice(0, 4);

  return (
    <AppShell
      title="Good morning, Administrator"
      subtitle="Live landslide intelligence · North Eastern Region · updated 3 min ago"
      actions={
        <Link
          to="/priority"
          className="hidden items-center gap-2 rounded-xl bg-risk-very-high/12 px-3 py-2 text-xs font-semibold text-risk-very-high sm:flex"
        >
          <TriangleAlert className="size-4" />3 critical alerts
        </Link>
      }
    >
      <RoadTicker />

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="panel p-5 transition-shadow hover:shadow-lift">
            <div className="flex items-start justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {s.label}
              </span>
              <span
                className="size-2.5 rounded-full"
                style={{
                  backgroundColor:
                    s.tone === "critical"
                      ? "var(--risk-critical)"
                      : s.tone === "high"
                        ? "var(--risk-high)"
                        : s.tone === "warn"
                          ? "var(--risk-very-high)"
                          : "var(--primary)",
                }}
              />
            </div>
            <div className="num mt-3 text-4xl font-bold">{s.value}</div>
            <div className="mt-1 flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <ArrowUpRight className="size-3.5" />
              {s.delta}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.7fr_1fr]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold">GIS risk monitoring</h2>
            <span className="text-xs text-muted-foreground">Click a zone for AI breakdown</span>
          </div>
          <RiskMap />
        </div>

        <div className="space-y-5">
          <div className="panel p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Highest risk zones</h2>
              <Link to="/priority" className="text-xs font-semibold text-primary hover:underline">
                All priorities
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {top.map((z) => {
                const level = levelOf(z.riskScore);
                return (
                  <Link
                    key={z.id}
                    to="/ai-risk"
                    className="block rounded-xl border border-border/70 p-3 transition-colors hover:bg-accent/50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{z.name}</div>
                        <div className="text-[11px] text-muted-foreground">
                          {z.district}, {z.state} · road {z.road.toLowerCase()}
                        </div>
                      </div>
                      <span
                        className="num shrink-0 text-lg font-bold"
                        style={{ color: riskColor(level) }}
                      >
                        {z.riskScore}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${z.riskScore}%`, backgroundColor: riskColor(level) }}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="panel p-5">
            <h2 className="text-base font-bold">Weather-linked risk · today</h2>
            <div className="mt-3 flex gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <CloudRain className="size-4 text-primary" /> 156 mm expected
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Droplets className="size-4 text-primary" /> soil 82%
              </span>
            </div>
            <div className="mt-4 h-[150px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecast}>
                  <defs>
                    <linearGradient id="riskFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--risk-very-high)" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="var(--risk-very-high)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                  <YAxis width={28} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid var(--border)",
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="risk"
                    name="Risk score"
                    stroke="var(--risk-very-high)"
                    strokeWidth={2}
                    fill="url(#riskFill)"
                  />
                  <Area
                    type="monotone"
                    dataKey="rain"
                    name="Rainfall mm"
                    stroke="var(--primary)"
                    strokeWidth={2}
                    fill="transparent"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 rounded-xl bg-accent/60 p-3 text-xs leading-relaxed text-accent-foreground">
              Risk is expected to peak between 14:00–19:00 as 72-hour cumulative rainfall crosses the
              critical threshold.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <RoadStatusPanel />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_1.2fr]">
        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Live alert feed</h2>
            <Link to="/alerts" className="text-xs font-semibold text-primary hover:underline">
              Alert center
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {alerts.slice(0, 4).map((a) => (
              <div key={a.id} className="flex gap-3 rounded-xl border border-border/70 p-3">
                <span
                  className="mt-1 h-auto w-1 shrink-0 rounded-full"
                  style={{ backgroundColor: riskColor(a.level) }}
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <RiskBadge level={a.level} size="sm" />
                    <span className="text-[11px] text-muted-foreground">{a.minutesAgo} min ago</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold">{a.title}</div>
                  <div className="text-xs text-muted-foreground">{a.zone}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Risk escalation · last 7 days</h2>
            <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Radio className="size-3.5 text-risk-low" /> streaming
            </span>
          </div>
          <div className="mt-4 h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={riskTrend}>
                <defs>
                  <linearGradient id="critFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--risk-critical)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--risk-critical)" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="highFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--risk-high)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--risk-high)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                <YAxis width={28} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }}
                />
                <Area
                  type="monotone"
                  dataKey="high"
                  name="High risk zones"
                  stroke="var(--risk-high)"
                  strokeWidth={2}
                  fill="url(#highFill)"
                />
                <Area
                  type="monotone"
                  dataKey="critical"
                  name="Critical zones"
                  stroke="var(--risk-critical)"
                  strokeWidth={2}
                  fill="url(#critFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
