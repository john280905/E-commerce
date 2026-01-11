import React from "react";

const ProductCard = ({ product }) => (
  <div
    style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      overflow: "hidden",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-5px)";
      e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    }}
  >
    <img
      src={product.image}
      alt={product.name}
      style={{ width: "100%", height: "250px", objectFit: "cover" }}
    />
    <div style={{ padding: "20px" }}>
      <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>{product.name}</h3>
      <p style={{ color: "#666", margin: "0 0 15px 0" }}>
        {product.description}
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3 style={{ color: "#e74c3c", margin: 0 }}>${product.price}</h3>
        <button
          style={{
            background: "linear-gradient(45deg, #667eea, #764ba2)",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "25px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  </div>
);

export default ProductCard;
