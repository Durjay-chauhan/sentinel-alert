import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, CloudRain, Droplets, Home, Map, Phone, ShieldAlert, TriangleAlert } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RiskBadge, ScoreRing } from "@/components/risk-ui";

export const Route = createFileRoute("/citizen")({
  head: () => ({
    meta: [
      { title: "Citizen App Preview — LandslideGuard NER" },
      {
        name: "description",
        content:
          "Mobile citizen experience: local landslide risk score, emergency warning screen, offline reporting and multilingual alerts.",
      },
      { property: "og:title", content: "Citizen App Preview — LandslideGuard NER" },
      {
        property: "og:description",
        content: "See what residents see: local risk, critical warnings, safe routes and one-tap incident reporting.",
      },
    ],
  }),
  component: CitizenPage,
});

const LANGS = ["English", "हिन्दी", "অসমীয়া", "বাংলা", "মৈতৈলোন্", "Khasi", "Mizo", "नेपाली"];

function CitizenPage() {
  const [lang, setLang] = useState("English");

  return (
    <AppShell
      title="Citizen & field officer app"
      subtitle="Simplified mobile experience with offline reporting and multilingual warnings"
      actions={
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-ring/40"
        >
          {LANGS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      }
    >
      <div className="flex flex-wrap justify-center gap-8">
        <Phone_ title="Home">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold">LandslideGuard</span>
            <Bell className="size-4 text-muted-foreground" />
          </div>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Your area · Gangtok
          </p>
          <div className="mt-2 grid place-items-center">
            <ScoreRing score={48} size={140} />
            <div className="mt-2">
              <RiskBadge level="HIGH" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            <Tile icon={<CloudRain className="size-4" />} label="Rainfall" value="86 mm" />
            <Tile icon={<Droplets className="size-4" />} label="Soil" value="61%" />
          </div>
          <Link
            to="/risk-map"
            className="mt-3 block rounded-xl border border-border py-2.5 text-center text-xs font-semibold"
          >
            View risk map
          </Link>
          <Link
            to="/report"
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-risk-very-high py-2.5 text-center text-xs font-bold text-white"
          >
            <TriangleAlert className="size-4" /> Report an issue
          </Link>
          <div className="mt-auto flex justify-between pt-4 text-[10px] text-muted-foreground">
            {[
              { i: <Home className="size-4" />, l: "Home" },
              { i: <Map className="size-4" />, l: "Map" },
              { i: <TriangleAlert className="size-4" />, l: "Report" },
              { i: <Bell className="size-4" />, l: "Alerts" },
            ].map((t) => (
              <span key={t.l} className="flex flex-col items-center gap-1">
                {t.i}
                {t.l}
              </span>
            ))}
          </div>
        </Phone_>

        <Phone_ title="Emergency warning" tone="critical">
          <div className="grid flex-1 place-items-center text-center">
            <div>
              <div
                className="mx-auto grid size-16 place-items-center rounded-full"
                style={{ backgroundColor: "color-mix(in oklab, var(--risk-critical) 16%, transparent)" }}
              >
                <ShieldAlert className="size-8" style={{ color: "var(--risk-critical)" }} />
              </div>
              <h3
                className="mt-4 text-sm font-bold uppercase tracking-widest"
                style={{ color: "var(--risk-critical)" }}
              >
                Critical landslide risk
              </h3>
              <p className="mt-2 text-xs text-muted-foreground">
                Your area is currently at very high risk.
              </p>
              <div className="num mt-4 text-5xl font-bold">91</div>
              <p className="text-[11px] uppercase tracking-widest text-muted-foreground">of 100</p>
              <p className="mt-4 text-xs leading-relaxed text-foreground/80">
                Heavy rainfall and unstable slope detected. Avoid travel through highlighted areas.
              </p>
              <div className="mt-5 space-y-2">
                <button className="w-full rounded-xl bg-primary py-2.5 text-xs font-bold text-primary-foreground">
                  View safe route
                </button>
                <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-border py-2.5 text-xs font-semibold">
                  <Phone className="size-3.5" /> Emergency contact
                </button>
              </div>
            </div>
          </div>
        </Phone_>

        <div className="panel h-fit max-w-sm p-6">
          <h2 className="text-base font-bold">Built for low-network NER field conditions</h2>
          <ol className="mt-4 space-y-3 text-sm text-foreground/80">
            {[
              "Officer captures photo — GPS tagged automatically",
              "Report stored on device when there is no signal",
              "Background sync uploads as soon as network returns",
              "Computer vision verifies evidence and updates risk score",
              "Warning is broadcast in the district's languages",
            ].map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="num grid size-6 shrink-0 place-items-center rounded-full bg-primary/12 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-5 rounded-xl bg-accent/60 p-3 text-xs leading-relaxed text-accent-foreground">
            Interface language: <span className="font-semibold">{lang}</span>. Voice warnings can be added
            per district for lower-literacy communities.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function Phone_({
  title,
  children,
  tone,
}: {
  title: string;
  children: React.ReactNode;
  tone?: "critical";
}) {
  return (
    <div className="text-center">
      <div
        className="mx-auto flex h-[620px] w-[320px] flex-col rounded-[2.4rem] border-8 border-command bg-card p-5 shadow-lift"
        style={
          tone === "critical"
            ? { boxShadow: "0 0 0 4px color-mix(in oklab, var(--risk-critical) 25%, transparent), var(--shadow-lift)" }
            : undefined
        }
      >
        {children}
      </div>
      <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</p>
    </div>
  );
}

function Tile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-muted/60 p-3 text-left">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        <span className="text-primary">{icon}</span>
        {label}
      </div>
      <div className="num mt-1 text-sm font-bold">{value}</div>
    </div>
  );
}
