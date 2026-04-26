import type { ReactElement, ReactNode } from "react";

type CodeBlockProps = {
  children: ReactNode;
};

export function CodeBlock({ children }: CodeBlockProps): ReactElement {
  return (
    <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-[#0f172a] p-4 text-sm text-slate-100 shadow-card">
      <code className="whitespace-pre-wrap break-words">{children}</code>
    </pre>
  );
}
