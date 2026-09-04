import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BrainCircuit, CloudRain, History, Mountain, Sparkles, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { FactorBar, RiskBadge, ScoreRing, riskColor } from "@/components/risk-ui";
import { RISK_META, contributors, forecast, predictRisk, zones } from "@/lib/mock-data";

export const Route = createFileRoute("/ai-risk")({
  head: () => ({
    meta: [
      { title: "AI Risk Intelligence — LandslideGuard NER" },
      {
        name: "description",
        content:
          "Explainable AI landslide prediction: adjust rainfall, soil moisture, slope and elevation to see live risk score, probability and contributing factors.",
      },
      { property: "og:title", content: "AI Risk Intelligence — LandslideGuard NER" },
      {
        property: "og:description",
        content: "See why the model flags a slope as critical — factor-by-factor explainability with a live simulator.",
      },
    ],
  }),
  component: AiRiskPage,
});

function AiRiskPage() {
  const [zoneId, setZoneId] = useState(zones[0]!.id);
  const zone = zones.find((z) => z.id === zoneId)!;
  const [rainfall, setRainfall] = useState(zone.rainfall);
  const [soil, setSoil] = useState(zone.soilMoisture);
  const [slope, setSlope] = useState(zone.slope);
  const [elevation, setElevation] = useState(zone.elevation);
  const [history, setHistory] = useState(zone.history);

  const prediction = useMemo(
    () => predictRisk({ rainfall, soilMoisture: soil, slope, elevation, history }),
    [rainfall, soil, slope, elevation, history],
  );

  function loadZone(id: string) {
    const z = zones.find((x) => x.id === id)!;
    setZoneId(id);
    setRainfall(z.rainfall);
    setSoil(z.soilMoisture);
    setSlope(z.slope);
    setElevation(z.elevation);
    setHistory(z.history);
  }

  return (
    <AppShell
      title="AI risk intelligence"
      subtitle="XGBoost model v2.4 · 7 features · trained on 1,842 historical NER incidents"
      actions={
        <select
          value={zoneId}
          onChange={(e) => loadZone(e.target.value)}
          className="rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-ring/40"
        >
          {zones.map((z) => (
            <option key={z.id} value={z.id}>
              {z.name}
            </option>
          ))}
        </select>
      }
    >
      <div className="grid gap-5 xl:grid-cols-[1fr_1.1fr]">
        <div className="panel p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <BrainCircuit className="size-4 text-primary" /> Landslide prediction
          </div>
          <h2 className="mt-2 text-lg font-bold">{zone.name}</h2>
          <p className="text-xs text-muted-foreground">
            {zone.district}, {zone.state} · elevation {elevation} m
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-6">
            <ScoreRing score={prediction.riskScore} />
            <div className="space-y-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Landslide probability
                </div>
                <div className="num text-4xl font-bold">
                  {Math.round(prediction.probability * 100)}%
                </div>
              </div>
              <RiskBadge level={prediction.riskLevel} />
              <p className="max-w-[190px] text-xs leading-relaxed text-muted-foreground">
                Recommended: {RISK_META[prediction.riskLevel].action.toLowerCase()}.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 rounded-2xl bg-muted/60 p-4">
            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Live simulator
            </div>
            <Slider label="Rainfall (24h)" unit=" mm" value={rainfall} min={0} max={300} onChange={setRainfall} />
            <Slider label="Soil moisture" unit="%" value={soil} min={10} max={100} onChange={setSoil} />
            <Slider label="Slope angle" unit="°" value={slope} min={5} max={60} onChange={setSlope} />
            <Slider label="Elevation" unit=" m" value={elevation} min={100} max={3000} step={10} onChange={setElevation} />
            <Slider label="Past landslides" unit="" value={history} min={0} max={10} onChange={setHistory} />
          </div>
        </div>

        <div className="space-y-5">
          <div className="panel p-6">
            <h2 className="text-base font-bold">Why is this area risky?</h2>
            <p className="text-xs text-muted-foreground">Feature contribution (explainable AI)</p>
            <div className="mt-4 space-y-3.5">
              {contributors.map((c) => (
                <FactorBar key={c.factor} label={c.factor} value={c.weight} />
              ))}
            </div>
          </div>

          <div className="panel p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <Sparkles className="size-4 text-primary" /> AI insight
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm font-semibold">
              <TrendingUp className="size-4 text-risk-very-high" />
              Risk increased by {zone.trend}% in the last 6 hours
            </p>
            <ul className="mt-3 space-y-2 text-sm text-foreground/80">
              <li className="flex items-center gap-2">
                <CloudRain className="size-4 text-primary" /> 72h cumulative rainfall above threshold
              </li>
              <li className="flex items-center gap-2">
                <Mountain className="size-4 text-primary" /> Slope {zone.slope}° with fragile soil cover
              </li>
              <li className="flex items-center gap-2">
                <History className="size-4 text-primary" /> {zone.history} recorded landslides nearby
              </li>
            </ul>
            <p
              className="mt-4 rounded-xl p-3 text-xs leading-relaxed"
              style={{
                backgroundColor: `color-mix(in oklab, ${riskColor(prediction.riskLevel)} 10%, transparent)`,
                color: riskColor(prediction.riskLevel),
              }}
            >
              Recommended action: increase field monitoring, pre-position road clearance teams and issue a
              travel advisory for the highlighted corridor.
            </p>
          </div>

          <div className="panel p-6">
            <h2 className="text-base font-bold">24-hour forecast risk</h2>
            <div className="mt-4 h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={forecast}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                  <YAxis width={28} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }}
                  />
                  <Bar dataKey="risk" name="Risk score" fill="var(--risk-very-high)" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="rain" name="Rainfall mm" fill="var(--primary)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Slider({
  label,
  unit,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-foreground/80">{label}</span>
        <span className="num font-semibold">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1.5 w-full accent-[var(--primary)]"
      />
    </label>
  );
}
