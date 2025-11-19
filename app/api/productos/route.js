// app/api/productos/route.js
export async function GET() {
  const productos = [
    { id: 1, nombre: "Laptop", precio: 1200, imagen: "/laptop1.jpg" },
    { id: 2, nombre: "Mouse", precio: 25, imagen: "/mouse.jpg" },
    { id: 3, nombre: "Monitor", precio: 260, imagen: "/monitor.jpg" }
  ];
  return Response.json(productos);
}