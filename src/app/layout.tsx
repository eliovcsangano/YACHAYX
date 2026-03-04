import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "QuechuaDuo — Aprende Quechua Jugando",
  description:
    "Plataforma gamificada para aprender quechua con lecciones interactivas, rachas diarias y competencia entre amigos.",
  keywords: ["quechua", "aprender", "idiomas", "gamificación", "duolingo"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${outfit.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
