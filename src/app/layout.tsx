import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinanceAI Pro — Assistente AI per Consulenti Finanziari",
  description: "Potenzia la tua consulenza finanziaria con l'intelligenza artificiale. Onboarding clienti, analisi documenti, scenari previsionali e molto altro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
