import ProductCard from "../components/ProductCard";

// Definir el tipo para el producto
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
}

export default async function ProductosPage() {
  // Obtener productos desde la API
  const response = await fetch("http://localhost:3000/api/productos", { cache: "no-store" });
  const productos: Producto[] = await response.json();

  return (
    <main style={{ 
      padding: "60px 20px", 
      maxWidth: "1400px", 
      margin: "0 auto",
      minHeight: "80vh"
    }}>
      <div style={{
        textAlign: "center",
        marginBottom: "60px"
      }}>
        <h1 style={{ 
          fontSize: "4rem", 
          background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          marginBottom: "15px",
          fontWeight: "800"
        }}>
          Todos los Productos
        </h1>
        <p style={{
          color: "#94a3b8",
          fontSize: "1.3rem",
          maxWidth: "700px",
          margin: "0 auto"
        }}>
          Explora nuestra colección completa de tecnología de vanguardia
        </p>
      </div>

      {/* Filtros */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        marginBottom: "50px",
        flexWrap: "wrap"
      }}>
        {["Todos", "Laptops", "Periféricos", "Monitores"].map((filter) => (
          <button
            key={filter}
            style={{
              background: filter === "Todos" 
                ? "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)" 
                : "rgba(59, 130, 246, 0.1)",
              color: filter === "Todos" ? "white" : "#94a3b8",
              border: "1px solid #3b82f6",
              padding: "12px 24px",
              borderRadius: "25px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid de productos */}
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

      {/* Estadísticas */}
      <div style={{
        marginTop: "80px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "30px",
        padding: "40px 20px",
        background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
        borderRadius: "20px",
        border: "1px solid #475569"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ 
            fontSize: "3rem", 
            color: "#3b82f6", 
            fontWeight: "800",
            marginBottom: "10px"
          }}>
            {productos.length}+
          </div>
          <div style={{ color: "#94a3b8", fontSize: "1.1rem" }}>
            Productos Disponibles
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ 
            fontSize: "3rem", 
            color: "#059669", 
            fontWeight: "800",
            marginBottom: "10px"
          }}>
            24/7
          </div>
          <div style={{ color: "#94a3b8", fontSize: "1.1rem" }}>
            Soporte Técnico
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ 
            fontSize: "3rem", 
            color: "#dc2626", 
            fontWeight: "800",
            marginBottom: "10px"
          }}>
            100%
          </div>
          <div style={{ color: "#94a3b8", fontSize: "1.1rem" }}>
            Garantía Calidad
          </div>
        </div>
      </div>
    </main>
  );
}