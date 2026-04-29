"use client";

export type TabId = "bureau" | "expeditions" | "compagnons" | "chroniques";

const TABS: { id: TabId; label: string }[] = [
  { id: "bureau", label: "Bureau" },
  { id: "expeditions", label: "Expéditions" },
  { id: "compagnons", label: "Compagnons" },
  { id: "chroniques", label: "Chroniques" },
];

export function TabNav({
  active,
  onChange,
}: {
  active: TabId;
  onChange: (id: TabId) => void;
}) {
  return (
    <nav className="border-b border-ink-500/40">
      <div className="mx-auto flex max-w-6xl gap-2 px-6">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`relative px-4 py-3 font-serif text-sm uppercase tracking-[0.25em] transition-colors ${
              active === t.id
                ? "text-gold-bright"
                : "text-ink-200/60 hover:text-ink-100"
            }`}
          >
            {t.label}
            {active === t.id && (
              <span className="absolute inset-x-2 bottom-0 h-px bg-gold" />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
