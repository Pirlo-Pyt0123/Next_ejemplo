import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechStore Dark",
  description: "Catálogo de productos tecnológicos - Tema Oscuro",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          minHeight: "100vh",
          color: "#e2e8f0"
        }}
      >
        <Navbar />
        {children}
        <footer style={{ 
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", 
          padding: "30px", 
          textAlign: "center", 
          marginTop: "60px",
          color: "#94a3b8",
          fontSize: "1.1rem",
          borderTop: "1px solid #334155"
        }}>
          <div style={{
            maxWidth: "1200px",
            margin: "0 auto"
          }}>
            © {new Date().getFullYear()} TechStore Dark - Grupo 5 
          </div>
        </footer>
      </body>
    </html>
  );
}
