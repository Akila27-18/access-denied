import React from "react";

export default function AccessDenied() {
  return (
    <div style={{
      display: "flex",
      height: "100vh",
      alignItems: "center",
      justifyContent: "center",
      background: "#f3f4f6"
    }}>
      <div style={{
        padding: 24,
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        textAlign: "center"
      }}>
        <h1 style={{ color: "#dc2626", margin: 0 }}>Access Denied</h1>
        <p style={{ marginTop: 8, color: "#374151" }}>
          You must be logged in to view this page.
        </p>
      </div>
    </div>
  );
}
