import React from "react";

const Navbar = () => (
  <nav
    style={{
      background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
      padding: "1rem 0",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    }}
  >
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ color: "white", margin: 0 }}>E-Shop</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <span style={{ color: "white" }}>Home</span>
        <span style={{ color: "white" }}>Cart (0)</span>
        <span style={{ color: "white" }}>Login</span>
      </div>
    </div>
  </nav>
);

export default Navbar;
