import Image from "next/image";
import ProductCard from "./components/ProductCard";

// Definir el tipo para el producto
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
}

export default async function HomePage() {
  // 1. Comunicación con backend (API interna)
  const response = await fetch("http://localhost:3000/api/productos", { cache: "no-store" });
  const productos: Producto[] = await response.json();

  // 2. Renderiza los productos usando arreglo y objetos
  return (
    <main style={{ 
      padding: "60px 20px", 
      maxWidth: "1200px", 
      margin: "0 auto",
      minHeight: "80vh"
    }}>
      <div style={{
        textAlign: "center",
        marginBottom: "60px"
      }}>
        <h1 style={{ 
          fontSize: "3.5rem", 
          background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          marginBottom: "15px",
          fontWeight: "700"
        }}>
           Catálogo Macizo
        </h1>
        <p style={{
          color: "#94a3b8",
          fontSize: "1.2rem",
          maxWidth: "600px",
          margin: "0 auto"
        }}>
          Descubre nuestra selección premium de productos tecnológicos
        </p>
      </div>
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "40px", 
        padding: "0 20px"
      }}>
        {productos.map((prod) => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>
    </main>
  );
}
