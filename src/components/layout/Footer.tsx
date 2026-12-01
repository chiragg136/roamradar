import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/Logo";
import { DemoBadge } from "@/components/ui-kit/states";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { to: "/explore", label: "Explore Map" },
      { to: "/planner", label: "AI Planner" },
      { to: "/whatif", label: "What If?" },
    ],
  },
  {
    title: "Intelligence",
    links: [
      { to: "/safety", label: "Safety Radar" },
      { to: "/eco", label: "EcoRoute" },
      { to: "/emergency", label: "Emergency Mode" },
    ],
  },
  {
    title: "You",
    links: [
      { to: "/dashboard", label: "Dashboard" },
      { to: "/gamification", label: "Gamification Hub" },
      { to: "/passport", label: "Coastal Passport" },
      { to: "/saved", label: "Saved" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Discover India&apos;s coast with intelligence. RoamRadar tells you where to go, why,
            what the risks are, and how to travel safer, cheaper and greener.
          </p>
          <div className="mt-4">
            <DemoBadge label="Demo prototype · simulated data" />
          </div>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-foreground/80 hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border px-4 py-6 text-center text-xs text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} RoamRadar · B.Tech CSE-AIML academic prototype · Not a
        substitute for official marine safety advisories.
      </div>
    </footer>
  );
}
