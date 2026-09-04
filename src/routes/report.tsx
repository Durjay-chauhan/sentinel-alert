import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Camera, CheckCircle2, Loader2, MapPin, Scan } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RiskBadge, riskColor } from "@/components/risk-ui";
import { levelOf, reports } from "@/lib/mock-data";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Field Report & AI Image Analysis — LandslideGuard NER" },
      {
        name: "description",
        content:
          "Submit geo-tagged landslide reports with photos and watch computer vision detect cracks, rockfall and road damage to update the risk score.",
      },
      { property: "og:title", content: "Field Report & AI Image Analysis — LandslideGuard NER" },
      {
        property: "og:description",
        content: "Citizen and field-officer reporting with instant AI image analysis and risk score adjustment.",
      },
    ],
  }),
  component: ReportPage,
});

const ISSUES = ["Landslide", "Ground crack", "Rockfall", "Road blockage", "Flooding", "Other"];

type Phase = "idle" | "analyzing" | "done";

function ReportPage() {
  const [issues, setIssues] = useState<string[]>(["Ground crack"]);
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const fileRef = useRef<HTMLInputElement>(null);

  function onFile(f: File | undefined) {
    if (!f) return;
    setPreview(URL.createObjectURL(f));
    setPhase("analyzing");
    setTimeout(() => setPhase("done"), 2200);
  }

  const baseScore = 67;
  const uplift = 12;
  const newScore = baseScore + uplift;

  return (
    <AppShell title="Field report & AI image analysis" subtitle="Geo-tagged incident reporting with computer-vision verification">
      <div className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <div className="panel p-6">
          <h2 className="text-base font-bold">Report an incident</h2>
          <p className="text-xs text-muted-foreground">What did you observe?</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {ISSUES.map((i) => {
              const on = issues.includes(i);
              return (
                <button
                  key={i}
                  onClick={() => setIssues((p) => (on ? p.filter((x) => x !== i) : [...p, i]))}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"
                  }`}
                >
                  {i}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => fileRef.current?.click()}
            className="mt-5 grid w-full place-items-center gap-2 rounded-2xl border-2 border-dashed border-border bg-muted/40 py-10 transition-colors hover:border-primary/60 hover:bg-accent/40"
          >
            {preview ? (
              <img src={preview} alt="Uploaded incident evidence" className="max-h-48 rounded-xl object-cover" />
            ) : (
              <>
                <Camera className="size-7 text-primary" />
                <span className="text-sm font-semibold">Upload photo or video</span>
                <span className="text-xs text-muted-foreground">JPG, PNG or MP4 · stored offline until synced</span>
              </>
            )}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />

          <div className="mt-4 flex items-center gap-2 rounded-xl bg-muted/60 px-3 py-2.5 text-xs">
            <MapPin className="size-4 text-primary" />
            <span className="num font-semibold">27.3389° N, 88.6065° E</span>
            <span className="text-muted-foreground">· GPS locked</span>
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={4}
            placeholder="Describe what you observed…"
            className="mt-4 w-full resize-none rounded-xl border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring/40"
          />

          <button
            onClick={() =>
              toast.success("Report submitted", {
                description: `${issues.join(", ") || "Incident"} · queued for officer verification.`,
              })
            }
            className="mt-4 w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Submit report
          </button>
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            No network? The report is saved on-device and synced automatically.
          </p>
        </div>

        <div className="space-y-5">
          <div className="panel p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <Scan className="size-4 text-primary" /> AI image analysis
            </div>

            {phase === "idle" && (
              <p className="mt-4 text-sm text-muted-foreground">
                Upload a photo to run crack, rockfall and road-damage detection.
              </p>
            )}

            {phase === "analyzing" && (
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Loader2 className="size-4 animate-spin text-primary" /> Analyzing image…
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
                </div>
              </div>
            )}

            {phase === "done" && (
              <div className="mt-4 animate-rise space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-risk-low">
                  <CheckCircle2 className="size-4" /> Analysis complete · 91% confidence
                </div>
                <ul className="space-y-2 text-sm">
                  {["Ground crack", "Slope deformation", "Road damage"].map((d) => (
                    <li key={d} className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2">
                      <span>{d}</span>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-risk-very-high">
                        detected
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl border border-border p-4">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                    Risk adjustment
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-sm">
                    <span className="num text-muted-foreground line-through">{baseScore}</span>
                    <span className="num font-semibold text-risk-high">+{uplift} image evidence</span>
                    <span className="num ml-auto text-2xl font-bold" style={{ color: riskColor(levelOf(newScore)) }}>
                      {newScore}
                    </span>
                  </div>
                  <div className="mt-3">
                    <RiskBadge level={levelOf(newScore)} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="panel p-6">
            <h2 className="text-base font-bold">Recent reports</h2>
            <div className="mt-4 space-y-3">
              {reports.map((r) => (
                <div key={r.id} className="rounded-xl border border-border/70 p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <RiskBadge level={r.severity} size="sm" />
                    <span className="text-sm font-semibold">{r.type}</span>
                    <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      {r.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {r.zone} · {r.reporter} · {r.minutesAgo} min ago
                  </p>
                  <p className="mt-1 text-xs text-foreground/80">{r.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
