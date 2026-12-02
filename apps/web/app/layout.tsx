import type { Metadata, Viewport } from "next";
import { Michroma, Montserrat } from "next/font/google";
import "./globals.css";

const michroma = Michroma({ subsets: ["latin"], weight: "400", variable: "--font-brand" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "ASTRA",
  description: "ASTRA Education. Estamos creando la próxima dimensión educativa.",
};

export const viewport: Viewport = { themeColor: "#0e0720" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${michroma.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
