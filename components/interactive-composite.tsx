"use client";

import { useMemo, useState } from "react";
import type { ReactElement } from "react";

type NodeData = {
  id: string;
  label: string;
  cost: number;
};

const nodes: NodeData[] = [
  { id: "brick", label: "Brick", cost: 5 },
  { id: "window", label: "Window", cost: 120 },
  { id: "door", label: "Door", cost: 180 },
  { id: "floor", label: "Floor (Composite)", cost: 70 }
];

export function InteractiveComposite(): ReactElement {
  const [selected, setSelected] = useState<Record<string, number>>({
    brick: 12,
    window: 2,
    door: 1,
    floor: 1
  });

  const total = useMemo(() => {
    return nodes.reduce((sum, item) => {
      const count = selected[item.id] ?? 0;
      return sum + count * item.cost;
    }, 0);
  }, [selected]);

  function updateCount(id: string, delta: number): void {
    setSelected((current) => {
      const next = Math.max((current[id] ?? 0) + delta, 0);
      return { ...current, [id]: next };
    });
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h3 className="text-xl font-semibold text-ink">Ինտերակտիվ օրինակ</h3>
      <p className="mt-2 text-slate-600">
        Տարրերը leaf, ամբողջությունը composite։ Գինը՝ `getCost()` գաղափարով։
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {nodes.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="font-medium text-ink">{item.label}</p>
            <p className="mt-1 text-sm text-slate-500">${item.cost} / միավոր</p>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateCount(item.id, -1)}
                className="h-8 w-8 rounded-md border border-slate-300 text-slate-700"
              >
                -
              </button>
              <span className="w-8 text-center text-sm">{selected[item.id] ?? 0}</span>
              <button
                type="button"
                onClick={() => updateCount(item.id, 1)}
                className="h-8 w-8 rounded-md border border-slate-300 text-slate-700"
              >
                +
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-gradient-to-r from-accent to-accent2 p-4 text-white">
        <p className="text-sm uppercase tracking-wider text-white/80">Ընդհանուր</p>
        <p className="mt-1 text-2xl font-semibold">${total}</p>
      </div>
    </section>
  );
}
