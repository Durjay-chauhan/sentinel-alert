import { RISK_META, type RiskLevel, levelOf } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function riskColor(level: RiskLevel) {
  return `var(--${RISK_META[level].token})`;
}

export function RiskBadge({
  level,
  className,
  size = "md",
}: {
  level: RiskLevel;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-semibold uppercase tracking-wide",
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]",
        className,
      )}
      style={{
        color: riskColor(level),
        borderColor: `color-mix(in oklab, ${riskColor(level)} 40%, transparent)`,
        backgroundColor: `color-mix(in oklab, ${riskColor(level)} 12%, transparent)`,
      }}
    >
      <span className="size-1.5 rounded-full" style={{ backgroundColor: riskColor(level) }} />
      {RISK_META[level].label}
    </span>
  );
}

export function ScoreRing({ score, size = 168 }: { score: number; size?: number }) {
  const level = levelOf(score);
  const r = size / 2 - 12;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--muted)" strokeWidth={10} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={riskColor(level)}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * score) / 100}
          style={{ transition: "stroke-dashoffset 900ms cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="num text-4xl font-bold" style={{ color: riskColor(level) }}>
          {score}
        </div>
        <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          risk score
        </div>
      </div>
    </div>
  );
}

export function FactorBar({ label, value }: { label: string; value: number }) {
  const level = levelOf(value);
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-foreground/80">{label}</span>
        <span className="num font-semibold">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full"
          style={{
            width: `${value}%`,
            backgroundColor: riskColor(level),
            transition: "width 900ms cubic-bezier(0.22,1,0.36,1)",
          }}
        />
      </div>
    </div>
  );
}

export function RiskLegend({ className }: { className?: string }) {
  const levels: RiskLevel[] = ["LOW", "MODERATE", "HIGH", "VERY_HIGH", "CRITICAL"];
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 text-xs", className)}>
      {levels.map((l) => (
        <span key={l} className="inline-flex items-center gap-1.5 text-muted-foreground">
          <span className="size-2.5 rounded-full" style={{ backgroundColor: riskColor(l) }} />
          {RISK_META[l].label}
        </span>
      ))}
    </div>
  );
}
