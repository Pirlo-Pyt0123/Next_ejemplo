"use client";

import Image from "next/image";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
}

interface ProductCardProps {
  product: Producto;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div 
      style={{ 
        background: "linear-gradient(145deg, #1e293b 0%, #334155 100%)",
        padding: "30px", 
        borderRadius: "20px",
        textAlign: "center",
        boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
        transition: "all 0.3s ease",
        border: "1px solid #475569",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow = "0 20px 60px rgba(59, 130, 246, 0.2)";
        e.currentTarget.style.border = "1px solid #3b82f6";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.3)";
        e.currentTarget.style.border = "1px solid #475569";
      }}
    >
      <div style={{
        background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
        padding: "20px",
        borderRadius: "16px",
        marginBottom: "25px",
        boxShadow: "0 8px 25px rgba(59, 130, 246, 0.3)"
      }}>
        <Image 
          src={product.imagen} 
          alt={product.nombre} 
          width={180} 
          height={120} 
          style={{ 
            borderRadius: "12px",
            filter: "brightness(1.1) contrast(1.1)"
          }}
        />
      </div>
      <h2 style={{ 
        fontSize: "1.8rem", 
        marginBottom: "20px", 
        color: "#e2e8f0",
        fontWeight: "700"
      }}>
        {product.nombre}
      </h2>
      <div style={{
        background: "linear-gradient(135deg, #059669 0%, #065f46 100%)",
        color: "white",
        padding: "15px 25px",
        borderRadius: "30px",
        fontSize: "1.4rem",
        fontWeight: "800",
        display: "inline-block",
        boxShadow: "0 6px 20px rgba(5, 150, 105, 0.4)",
        border: "2px solid rgba(255,255,255,0.1)"
      }}>
        Bs{product.precio}
      </div>
    </div>
  );
}