import type { Metadata } from "next";
import { Roboto } from 'next/font/google'; // Import Roboto
import "./globals.css";

// Configure Roboto font
const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto", // Optional: if you want to use it with CSS variables
});

export const metadata: Metadata = {
  title: "Millot Déménagement - Votre Déménagement en Toute Sérénité",
  description: "Depuis plus de 45 ans, Millot Déménagement est votre partenaire de confiance à Toulon et dans le Var pour tous vos déménagements (particuliers, professionnels, garde-meuble, international). Demandez un devis gratuit !",
    generator: 'v0.dev'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={roboto.className}> {/* Apply Roboto font globally */}
        {children}
      </body>
    </html>
  );
}
