import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumière Éternelle — Expédition 33",
  description:
    "Un idle game inspiré de Clair Obscur : Expédition 33. Dirigez le Bureau des Expéditions et écrivez la chronique d'une époque.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
