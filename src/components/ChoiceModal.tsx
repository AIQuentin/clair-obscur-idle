"use client";
import { useGameStore } from "@/game/store";
import { getEventDef } from "@/game/events";

export function ChoiceModal() {
  const pending = useGameStore((s) => s.pendingChoice);
  const resolve = useGameStore((s) => s.resolveChoice);
  if (!pending) return null;
  const ev = getEventDef(pending.eventId);
  if (!ev) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/85 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded border border-gold/40 bg-ink-800/95 p-6 shadow-2xl animate-fadeIn">
        <h2 className="font-serif text-2xl text-gold-bright">{ev.title}</h2>
        <div className="mt-4 whitespace-pre-line font-serif text-base leading-relaxed text-ink-100">
          {ev.body}
        </div>
        <div className="mt-6 space-y-2">
          {ev.options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => resolve(opt.id)}
              className="block w-full rounded border border-ink-500/40 bg-ink-700/50 px-4 py-3 text-left transition hover:border-gold/70"
            >
              <div className="font-serif text-base text-ink-50">
                {opt.label}
              </div>
              <div className="mt-1 text-xs text-ink-200/60">
                {opt.description}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
