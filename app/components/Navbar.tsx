"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Inicio" },
    { href: "/productos", label: "Productos" },
    { href: "/contacto", label: "Contacto" }
  ];

  return (
    <nav style={{
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
      padding: "0 20px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      borderBottom: "1px solid #334155"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 0"
      }}>
        {/* Logo */}
        <div style={{
          fontSize: "1.8rem",
          fontWeight: "700",
          background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          TiendaUnica
        </div>

        {/* Navigation Links */}
        <div style={{
          display: "flex",
          gap: "10px"
        }}>
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 20px",
                borderRadius: "12px",
                textDecoration: "none",
                color: pathname === item.href ? "#ffffff" : "#94a3b8",
                background: pathname === item.href 
                  ? "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)" 
                  : "transparent",
                transition: "all 0.3s ease",
                fontWeight: pathname === item.href ? "600" : "500",
                boxShadow: pathname === item.href 
                  ? "0 4px 15px rgba(59, 130, 246, 0.4)" 
                  : "none"
              }}
              onMouseEnter={(e) => {
                if (pathname !== item.href) {
                  e.currentTarget.style.background = "rgba(59, 130, 246, 0.1)";
                  e.currentTarget.style.color = "#ffffff";
                }
              }}
              onMouseLeave={(e) => {
                if (pathname !== item.href) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#94a3b8";
                }
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}