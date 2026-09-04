import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  Phone,
  Ambulance,
  Flame,
  Shield,
  Radio,
  HeartPulse,
  Search,
  Copy,
  Siren,
  Hospital,
  Truck,
  LifeBuoy,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/emergency")({
  component: EmergencyPage,
  head: () => ({
    meta: [
      { title: "Emergency Contacts & Helplines — LandslideGuard NER" },
      {
        name: "description",
        content:
          "One-tap emergency numbers for landslide response across North East India: NDRF, SDMA, ambulance, police, fire, district control rooms and hospitals.",
      },
      { property: "og:title", content: "Emergency Contacts & Helplines — LandslideGuard NER" },
      {
        property: "og:description",
        content:
          "National, state and district emergency helplines for landslide rescue, evacuation and medical response.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const sos = [
  { label: "All-in-one Emergency", number: "112", icon: Siren, tone: "bg-risk-critical" },
  { label: "Ambulance", number: "108", icon: Ambulance, tone: "bg-risk-very-high" },
  { label: "Police", number: "100", icon: Shield, tone: "bg-risk-high" },
  { label: "Fire & Rescue", number: "101", icon: Flame, tone: "bg-risk-moderate" },
];

const national = [
  { name: "NDMA Control Room", number: "1078", note: "National Disaster Management Authority", icon: LifeBuoy },
  { name: "NDRF Helpline", number: "011-24363260", note: "National Disaster Response Force HQ", icon: Truck },
  { name: "Disaster Management (State)", number: "1070", note: "State emergency operations centre", icon: Radio },
  { name: "District Control Room", number: "1077", note: "District disaster cell", icon: Phone },
  { name: "Landslide / Geo Hazard Cell (GSI)", number: "033-22861676", note: "Geological Survey of India", icon: Search },
  { name: "Mental Health & Trauma", number: "14416", note: "Tele-MANAS post-disaster support", icon: HeartPulse },
];

const states = [
  { state: "Meghalaya", seoc: "0364-2502098", helpline: "1070", officer: "SDMA Shillong" },
  { state: "Assam", seoc: "0361-2237219", helpline: "1070", officer: "ASDMA Guwahati" },
  { state: "Sikkim", seoc: "03592-201145", helpline: "1077", officer: "SSDMA Gangtok" },
  { state: "Arunachal Pradesh", seoc: "0360-2214745", helpline: "1070", officer: "DDMA Itanagar" },
  { state: "Manipur", seoc: "0385-2458366", helpline: "1070", officer: "MSDMA Imphal" },
  { state: "Mizoram", seoc: "0389-2329202", helpline: "1077", officer: "DM&R Aizawl" },
  { state: "Nagaland", seoc: "0370-2291122", helpline: "1070", officer: "NSDMA Kohima" },
  { state: "Tripura", seoc: "0381-2416045", helpline: "1070", officer: "TSDMA Agartala" },
];

const field = [
  { name: "NDRF 1st Bn — Guwahati", number: "0361-2840284", type: "Rescue team", eta: "42 min", icon: Truck },
  { name: "SDRF Shillong Unit", number: "0364-2224001", type: "Rescue team", eta: "18 min", icon: Truck },
  { name: "Civil Hospital Shillong", number: "0364-2224100", type: "Trauma centre", eta: "12 min", icon: Hospital },
  { name: "NEIGRIHMS Emergency", number: "0364-2538000", type: "Tertiary care", eta: "26 min", icon: Hospital },
  { name: "PWD Road Clearance Cell", number: "0364-2223315", type: "Debris clearing", eta: "35 min", icon: Truck },
  { name: "Power Grid Fault Desk", number: "1912", type: "Electrical hazard", eta: "—", icon: Flame },
];

function copy(number: string, name: string) {
  navigator.clipboard?.writeText(number);
  toast.success(`${name} copied`, { description: number });
}

function EmergencyPage() {
  const [q, setQ] = useState("");
  const match = (s: string) => s.toLowerCase().includes(q.trim().toLowerCase());

  return (
    <AppShell
      title="Emergency Contacts & Helplines"
      subtitle="One-tap dialling for rescue, medical and disaster-response units across the North East"
      actions={
        <a
          href="tel:112"
          className="hidden items-center gap-2 rounded-xl bg-risk-critical px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] sm:flex"
        >
          <Siren className="size-4" /> Call 112
        </a>
      }
    >
      <div className="space-y-6">
        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {sos.map((s) => (
            <a
              key={s.number}
              href={`tel:${s.number}`}
              className={cn(
                "group relative overflow-hidden rounded-2xl p-5 text-white shadow-sm transition-transform hover:-translate-y-1",
                s.tone,
              )}
            >
              <s.icon className="size-6 opacity-90" />
              <div className="mt-6 text-3xl font-black tracking-tight">{s.number}</div>
              <div className="text-sm font-medium opacity-90">{s.label}</div>
              <span className="absolute -right-6 -top-6 size-24 rounded-full bg-white/15 transition-transform group-hover:scale-125" />
            </a>
          ))}
        </section>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a state, agency, hospital or number…"
            className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-base font-bold">National disaster helplines</h2>
          <p className="text-xs text-muted-foreground">Available 24×7, toll-free where marked</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {national
              .filter((n) => match(n.name) || match(n.number) || match(n.note))
              .map((n) => (
                <div
                  key={n.number}
                  className="flex items-center gap-3 rounded-xl border border-border/70 bg-background p-3 transition-colors hover:border-primary/40"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <n.icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{n.name}</div>
                    <div className="truncate text-[11px] text-muted-foreground">{n.note}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => copy(n.number, n.name)}
                      className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-accent"
                      aria-label={`Copy ${n.name} number`}
                    >
                      <Copy className="size-3.5" />
                    </button>
                    <a
                      href={`tel:${n.number}`}
                      className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                    >
                      {n.number}
                    </a>
                  </div>
                </div>
              ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-base font-bold">State emergency operation centres</h2>
          <p className="text-xs text-muted-foreground">SEOC landline + state helpline for all 8 NER states</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="py-2 pr-3 font-semibold">State</th>
                  <th className="py-2 pr-3 font-semibold">Authority</th>
                  <th className="py-2 pr-3 font-semibold">SEOC</th>
                  <th className="py-2 pr-3 font-semibold">Helpline</th>
                  <th className="py-2 font-semibold text-right">Call</th>
                </tr>
              </thead>
              <tbody>
                {states
                  .filter((s) => match(s.state) || match(s.officer) || match(s.seoc) || match(s.helpline))
                  .map((s) => (
                    <tr key={s.state} className="border-b border-border/60 last:border-0 hover:bg-accent/40">
                      <td className="py-3 pr-3 font-semibold">{s.state}</td>
                      <td className="py-3 pr-3 text-muted-foreground">{s.officer}</td>
                      <td className="py-3 pr-3 tabular-nums">{s.seoc}</td>
                      <td className="py-3 pr-3 tabular-nums">{s.helpline}</td>
                      <td className="py-3 text-right">
                        <a
                          href={`tel:${s.seoc}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-accent"
                        >
                          <Phone className="size-3.5" /> Dial
                        </a>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-base font-bold">Nearest response & medical units</h2>
          <p className="text-xs text-muted-foreground">Ranked by ETA to the current highest-risk zone</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {field
              .filter((f) => match(f.name) || match(f.type) || match(f.number))
              .map((f) => (
                <div key={f.number} className="flex items-center gap-3 rounded-xl border border-border/70 p-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-risk-high/12 text-risk-high">
                    <f.icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{f.name}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {f.type} · ETA {f.eta}
                    </div>
                  </div>
                  <a
                    href={`tel:${f.number}`}
                    className="rounded-lg bg-foreground px-3 py-2 text-xs font-semibold text-background hover:opacity-90"
                  >
                    Call
                  </a>
                </div>
              ))}
          </div>
        </section>

        <section className="grid gap-3 md:grid-cols-3">
          {[
            {
              t: "Before evacuation",
              b: ["Carry ID, medicines, torch, power bank", "Switch off gas and mains power", "Move uphill, away from slope toe"],
            },
            {
              t: "During a landslide",
              b: ["Run perpendicular to debris flow", "Avoid river beds and culverts", "Curl up and protect your head if trapped"],
            },
            {
              t: "After the event",
              b: ["Call 112 and report exact GPS", "Do not re-enter cracked buildings", "Report new cracks via Field Report"],
            },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="text-sm font-bold">{c.t}</h3>
              <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                {c.b.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>

      <a
        href="tel:112"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-risk-critical text-white shadow-lg animate-pulse-ring sm:hidden"
        aria-label="Call emergency 112"
      >
        <Siren className="size-6" />
      </a>
    </AppShell>
  );
}
