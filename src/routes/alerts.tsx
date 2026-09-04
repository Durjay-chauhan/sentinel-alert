import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Bell, Mail, MessageSquare, Smartphone } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RiskBadge, riskColor } from "@/components/risk-ui";
import { alerts as seedAlerts, type RiskLevel } from "@/lib/mock-data";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Alert Center — LandslideGuard NER" },
      {
        name: "description",
        content:
          "Every landslide early warning in one feed: severity, affected zone, trigger reason and dispatch channels for SMS, app push and email.",
      },
      { property: "og:title", content: "Alert Center — LandslideGuard NER" },
      {
        property: "og:description",
        content: "Triage, acknowledge and broadcast landslide early warnings across districts.",
      },
    ],
  }),
  component: AlertsPage,
});

const FILTERS: ("ALL" | RiskLevel)[] = ["ALL", "CRITICAL", "VERY_HIGH", "HIGH", "MODERATE"];

function AlertsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("ALL");
  const [acked, setAcked] = useState<string[]>([]);
  const list = seedAlerts.filter((a) => filter === "ALL" || a.level === filter);

  return (
    <AppShell title="Alert center" subtitle="Automatic warnings triggered when risk crosses configured thresholds">
      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-accent"
                }`}
              >
                {f === "ALL" ? "All alerts" : f.replace("_", " ").toLowerCase()}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {list.map((a) => (
              <div
                key={a.id}
                className="panel flex gap-4 p-5 transition-shadow hover:shadow-lift"
                style={{ borderLeft: `4px solid ${riskColor(a.level)}` }}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <RiskBadge level={a.level} />
                    <span className="text-[11px] text-muted-foreground">{a.minutesAgo} minutes ago</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold">{a.title}</h3>
                  <p className="text-xs font-semibold text-muted-foreground">{a.zone}</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">{a.body}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        setAcked((p) => [...new Set([...p, a.id])]);
                        toast.success("Alert acknowledged", { description: a.zone });
                      }}
                      disabled={acked.includes(a.id)}
                      className="rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                      {acked.includes(a.id) ? "Acknowledged" : "Acknowledge"}
                    </button>
                    <button
                      onClick={() =>
                        toast.warning("Broadcast dispatched", {
                          description: `${a.zone} · SMS, app push and email sent.`,
                        })
                      }
                      className="rounded-xl border border-border px-3 py-2 text-xs font-semibold transition-colors hover:bg-accent"
                    >
                      Broadcast to citizens
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="panel p-6">
            <h2 className="text-base font-bold">Sample citizen warning</h2>
            <div
              className="mt-4 rounded-2xl p-5 text-center"
              style={{ backgroundColor: "color-mix(in oklab, var(--risk-critical) 12%, transparent)" }}
            >
              <Bell className="mx-auto size-7" style={{ color: "var(--risk-critical)" }} />
              <h3 className="mt-3 text-sm font-bold uppercase tracking-widest" style={{ color: "var(--risk-critical)" }}>
                Critical landslide risk
              </h3>
              <div className="num mt-3 text-4xl font-bold">91/100</div>
              <p className="mt-3 text-xs leading-relaxed text-foreground/80">
                Heavy rainfall and high soil saturation detected in West Sikkim. Avoid travel through the
                NH-10 corridor. Emergency teams are on standby.
              </p>
            </div>
          </div>

          <div className="panel p-6">
            <h2 className="text-base font-bold">Dispatch channels</h2>
            <div className="mt-4 space-y-3 text-sm">
              <Channel icon={<MessageSquare className="size-4" />} label="SMS gateway" value="12,480 recipients" />
              <Channel icon={<Smartphone className="size-4" />} label="App push" value="6,120 devices" />
              <Channel icon={<Mail className="size-4" />} label="Email to officials" value="184 officers" />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Warnings are delivered in English, Hindi, Assamese, Bengali, Manipuri, Khasi, Mizo and Nepali
              based on district configuration.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Channel({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2.5">
      <span className="flex items-center gap-2 text-foreground/80">
        <span className="text-primary">{icon}</span>
        {label}
      </span>
      <span className="num text-xs font-semibold">{value}</span>
    </div>
  );
}
