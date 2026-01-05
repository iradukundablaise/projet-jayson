import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trinity | Authentification", 
  description: "Plateforme d'authentification de l'application Trinity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-white bg-trinity-primary`}
      >
        {/* 🚨 NOUVEAU : Envelopper l'application avec le fournisseur d'authentification */}
        <AuthProvider>
            {children}
        </AuthProvider>
      </body>
    </html>
  );
}