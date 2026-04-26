import type { ReactElement, ReactNode } from "react";

type SectionProps = {
  id?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  title,
  subtitle,
  children,
  className = ""
}: SectionProps): ReactElement {
  return (
    <section
      id={id}
      className={`animate-fadeInUp rounded-2xl border border-slate-200 bg-white p-6 shadow-card ${className}`}
    >
      <h2 className="text-2xl font-semibold text-ink">{title}</h2>
      {subtitle ? <p className="mt-2 text-slate-600">{subtitle}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}
