import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Map as MapIcon,
  BrainCircuit,
  Siren,
  ListOrdered,
  FileImage,
  Smartphone,
  Bell,
  PhoneCall,
  Mountain,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/use-theme";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/risk-map", label: "Risk Map", icon: MapIcon },
  { to: "/ai-risk", label: "AI Risk Intelligence", icon: BrainCircuit },
  { to: "/priority", label: "Emergency Priority", icon: ListOrdered },
  { to: "/alerts", label: "Alert Center", icon: Siren },
  { to: "/report", label: "Field Report + Vision", icon: FileImage },
  { to: "/emergency", label: "Emergency Contacts", icon: PhoneCall },
  { to: "/citizen", label: "Citizen App", icon: Smartphone },
] as const;

export function AppShell({
  title,
  subtitle,
  children,
  actions,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { isDark, toggle } = useTheme();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-background">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col bg-command text-command-foreground transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="grid size-10 place-items-center rounded-xl bg-primary/25 ring-1 ring-inset ring-command-border">
            <Mountain className="size-5 text-command-foreground" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight">LandslideGuard</div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-command-muted">NER</div>
          </div>
          <button
            className="ml-auto rounded-md p-1 text-command-muted lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="mt-2 flex-1 space-y-1 px-3">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-command-foreground/12 font-semibold text-command-foreground"
                    : "text-command-muted hover:bg-command-foreground/8 hover:text-command-foreground",
                )}
              >
                <item.icon className="size-4 shrink-0" />
                <span className="truncate">{item.label}</span>
                {active && <span className="ml-auto size-1.5 rounded-full bg-risk-low" />}
              </Link>
            );
          })}
        </nav>

        <div className="m-3 rounded-2xl bg-command-foreground/8 p-4 ring-1 ring-inset ring-command-border">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-command-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-risk-low" />
              <span className="relative inline-flex size-2 rounded-full bg-risk-low" />
            </span>
            Live ingestion
          </div>
          <p className="mt-2 text-xs leading-relaxed text-command-muted">
            412 sensors · 9 districts · model v2.4 (XGBoost) refreshed 3 min ago
          </p>
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 bg-foreground/40 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur">
          <div className="flex items-center gap-4 px-4 py-4 sm:px-6">
            <button
              className="rounded-lg border border-border p-2 lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="size-4" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold sm:text-2xl">{title}</h1>
              <p className="truncate text-xs text-muted-foreground sm:text-sm">{subtitle}</p>
            </div>
            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              {actions}
              <button
                onClick={toggle}
                className="grid size-10 place-items-center rounded-xl border border-border bg-card transition-colors hover:bg-accent"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                title={isDark ? "Light mode" : "Dark mode"}
              >
                {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
              <Link
                to="/alerts"
                className="relative grid size-10 place-items-center rounded-xl border border-border bg-card transition-colors hover:bg-accent"
                aria-label="Alerts"
              >
                <Bell className="size-4" />
                <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-risk-very-high text-[10px] font-bold text-white">
                  3
                </span>
              </Link>
              <div className="hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 sm:flex">
                <span className="grid size-7 place-items-center rounded-lg bg-primary/12 text-[11px] font-bold text-primary">
                  AD
                </span>
                <div className="leading-tight">
                  <div className="text-xs font-semibold">Administrator</div>
                  <div className="text-[10px] text-muted-foreground">District Admin · NER</div>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main className="animate-rise px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
