import type { ContentSection } from "@/lib/content";
import type { ReactElement } from "react";

type SectionNavProps = {
  sections: ContentSection[];
};

export function SectionNav({ sections }: SectionNavProps): ReactElement {
  return (
    <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] overflow-auto rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-card lg:block">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
        Բովանդակություն
      </p>
      <nav className="space-y-2">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="block rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-soft hover:text-ink"
          >
            {section.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}
