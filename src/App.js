import React, { useState, useEffect } from "react";

export default function ContadorCurtidas() {
  const [curtidas, setCurtidas] = useState(0);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    if (curtidas >= 5) {
      setMensagem("Curtidas em alta!");
      console.log("Curtidas em alta!"); // também aparece no console
      // ou use: alert("Curtidas em alta!");
    } else {
      setMensagem("");
    }
  }, [curtidas]);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Contador de Curtidas</h2>
      <p>{curtidas} curtidas</p>
      <button
        onClick={() => setCurtidas(curtidas + 1)}
        style={{
          padding: "10px 20px",
          background: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Curtir 👍
      </button>
      {mensagem && (
        <p style={{ color: "green", fontWeight: "bold", marginTop: "10px" }}>
          {mensagem}
        </p>
      )}
    </div>
  );
}
