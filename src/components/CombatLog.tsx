"use client";
import { useEffect, useState } from "react";

// Affiche les lignes du log une par une, avec un délai (~400ms par ligne).
export function CombatLog({ lines }: { lines: string[] }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    setShown(0);
    if (lines.length === 0) return;
    const id = window.setInterval(() => {
      setShown((n) => {
        if (n >= lines.length) {
          window.clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, 400);
    return () => window.clearInterval(id);
  }, [lines]);

  return (
    <ol className="mt-3 space-y-1 border-l-2 border-ink-500/30 pl-4 font-serif text-sm">
      {lines.slice(0, shown).map((line, i) => (
        <li
          key={i}
          className="animate-fadeIn text-ink-100/90"
          style={{ animationDelay: `${i * 40}ms` }}
        >
          {line}
        </li>
      ))}
    </ol>
  );
}
