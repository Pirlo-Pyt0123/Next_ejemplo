"use client";

import { useState } from "react";

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("¡Mensaje enviado! Te contactaremos pronto.");
    setFormData({ nombre: "", email: "", mensaje: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
          fontSize: "4rem", 
          background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          marginBottom: "15px",
          fontWeight: "800"
        }}>
           Contáctanos
        </h1>
        <p style={{
          color: "#94a3b8",
          fontSize: "1.3rem",
          maxWidth: "600px",
          margin: "0 auto"
        }}>
          ¿Tienes alguna pregunta? Estamos aquí para ayudarte
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "60px",
        alignItems: "start"
      }}>
        {/* Formulario */}
        <div style={{
          background: "linear-gradient(145deg, #1e293b 0%, #334155 100%)",
          padding: "40px",
          borderRadius: "20px",
          border: "1px solid #475569",
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)"
        }}>
          <h2 style={{
            color: "#e2e8f0",
            fontSize: "1.8rem",
            marginBottom: "30px",
            fontWeight: "700"
          }}>
            Envíanos un mensaje
          </h2>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "25px" }}>
              <label style={{
                display: "block",
                color: "#94a3b8",
                marginBottom: "8px",
                fontWeight: "600"
              }}>
                Nombre
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius: "12px",
                  border: "1px solid #475569",
                  background: "#0f172a",
                  color: "#e2e8f0",
                  fontSize: "1rem",
                  outline: "none",
                  transition: "all 0.3s ease"
                }}
                onFocus={(e) => {
                  e.target.style.border = "1px solid #3b82f6";
                  e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1px solid #475569";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            <div style={{ marginBottom: "25px" }}>
              <label style={{
                display: "block",
                color: "#94a3b8",
                marginBottom: "8px",
                fontWeight: "600"
              }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius: "12px",
                  border: "1px solid #475569",
                  background: "#0f172a",
                  color: "#e2e8f0",
                  fontSize: "1rem",
                  outline: "none",
                  transition: "all 0.3s ease"
                }}
                onFocus={(e) => {
                  e.target.style.border = "1px solid #3b82f6";
                  e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1px solid #475569";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label style={{
                display: "block",
                color: "#94a3b8",
                marginBottom: "8px",
                fontWeight: "600"
              }}>
                Mensaje
              </label>
              <textarea
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                required
                rows={6}
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius: "12px",
                  border: "1px solid #475569",
                  background: "#0f172a",
                  color: "#e2e8f0",
                  fontSize: "1rem",
                  outline: "none",
                  resize: "vertical",
                  transition: "all 0.3s ease"
                }}
                onFocus={(e) => {
                  e.target.style.border = "1px solid #3b82f6";
                  e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1px solid #475569";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "18px",
                background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1.1rem",
                fontWeight: "700",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 6px 20px rgba(59, 130, 246, 0.4)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(59, 130, 246, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(59, 130, 246, 0.4)";
              }}
            >
               Enviar Mensaje
            </button>
          </form>
        </div>

        {/* Información de contacto */}
        <div>
          <div style={{
            background: "linear-gradient(145deg, #1e293b 0%, #334155 100%)",
            padding: "40px",
            borderRadius: "20px",
            border: "1px solid #475569",
            boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            marginBottom: "30px"
          }}>
            <h3 style={{
              color: "#e2e8f0",
              fontSize: "1.6rem",
              marginBottom: "25px",
              fontWeight: "700"
            }}>
              Información de Contacto
            </h3>

            <div style={{ marginBottom: "20px" }}>
              <div style={{
                color: "#3b82f6",
                fontSize: "1.5rem",
                marginBottom: "8px"
              }}>
                
              </div>
              <div style={{ color: "#94a3b8" }}>
                <strong>Email:</strong> elmerve77@gmail.com
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <div style={{
                color: "#3b82f6",
                fontSize: "1.5rem",
                marginBottom: "8px"
              }}>
                
              </div>
              <div style={{ color: "#94a3b8" }}>
                <strong>Teléfono:</strong> 67652401
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <div style={{
                color: "#3b82f6",
                fontSize: "1.5rem",
                marginBottom: "8px"
              }}>
                
              </div>
              <div style={{ color: "#94a3b8" }}>
                <strong>Dirección:</strong> Villa Armonia
              </div>
            </div>

            <div>
              <div style={{
                color: "#3b82f6",
                fontSize: "1.5rem",
                marginBottom: "8px"
              }}>
                
              </div>
              <div style={{ color: "#94a3b8" }}>
                <strong>Horarios:</strong> Lun-Vie 9:00-18:00
              </div>
            </div>
          </div>

          {/* Redes sociales */}
          <div style={{
            background: "linear-gradient(145deg, #1e293b 0%, #334155 100%)",
            padding: "30px",
            borderRadius: "20px",
            border: "1px solid #475569",
            boxShadow: "0 10px 40px rgba(0,0,0,0.3)"
          }}>
            <h3 style={{
              color: "#e2e8f0",
              fontSize: "1.4rem",
              marginBottom: "20px",
              fontWeight: "700"
            }}>
              Síguenos en redes
            </h3>
            <div style={{
              display: "flex",
              gap: "15px"
            }}>
             
            
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}