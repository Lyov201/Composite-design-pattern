import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Composite Pattern (HY)",
  description: "Composite pattern հայերենով՝ սահմանում, կառուցվածք, օրինակներ։"
};

type RootLayoutProps = Readonly<{ children: ReactNode }>;

export function RootLayout({ children }: RootLayoutProps): ReactElement {
  return (
    <html lang="hy">
      <body>{children}</body>
    </html>
  );
}

export default RootLayout;
