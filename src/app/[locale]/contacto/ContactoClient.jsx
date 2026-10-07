"use client";
import { useState } from "react";

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "http://localhost:4100/api/contact";
const ORIGEN = "automatika-studio";

const wrap = { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px", fontFamily: "system-ui, -apple-system, sans-serif", background: "#0b0b0f", color: "#e8e8ee" };
const card = { width: "100%", maxWidth: 460 };
const input = { width: "100%", padding: "11px 13px", margin: "6px 0 14px", borderRadius: 10, border: "1px solid #333", background: "#15151c", color: "#fff", boxSizing: "border-box", fontSize: 15 };
const btn = { width: "100%", padding: "12px 18px", borderRadius: 10, border: 0, background: "#2B6BFF", color: "#fff", fontWeight: 600, fontSize: 15, cursor: "pointer" };

export default function ContactoPage() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const f = e.currentTarget;
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: f.nombre.value,
          telefono: f.telefono.value,
          email: f.email.value,
          mensaje: f.mensaje.value,
          origen: ORIGEN,
          _gotcha: f._gotcha.value,
        }),
      });
      const data = await res.json();
      if (data.ok) { setStatus("ok"); f.reset(); }
      else { setStatus("error"); setError(data.error || "No se pudo enviar"); }
    } catch {
      setStatus("error");
      setError("No se pudo conectar");
    }
  }

  return (
    <main style={wrap}>
      <div style={card}>
        <h1 style={{ margin: "0 0 6px" }}>Contacto</h1>
        <p style={{ opacity: 0.7, margin: "0 0 8px" }}>Dejanos tu mensaje y te respondemos a la brevedad.</p>
        <p style={{ margin: "0 0 20px" }}>
          📞 <a href="tel:+543417833393" style={{ color: "#2B6BFF", textDecoration: "none" }}>+54 341 783-3393</a>
        </p>
        <form onSubmit={onSubmit}>
          <input name="nombre" placeholder="Nombre" required style={input} />
          <input name="telefono" placeholder="Teléfono" required style={input} />
          <input name="email" type="email" placeholder="Email" required style={input} />
          <textarea name="mensaje" placeholder="Mensaje" required rows={4} style={input} />
          <input name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
          <button type="submit" disabled={status === "sending"} style={btn}>
            {status === "sending" ? "Enviando…" : "Enviar"}
          </button>
          {status === "ok" && <p style={{ color: "#3ddc84" }}>✓ ¡Mensaje enviado!</p>}
          {status === "error" && <p style={{ color: "#ff6b6b" }}>✕ {error}</p>}
        </form>
      </div>
    </main>
  );
}
