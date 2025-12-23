export default function ProductCard({ products, onEdit, onDelete }) {
  return (
    <div className="grid">
      {products.map(p => (
        <div className="card" key={p.id}>
          <h3>{p.name}</h3>
          <p>Price: ₹{p.price}</p>
          <p>Category: {p.category}</p>
          <p>Stock: {p.stock}</p>

          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            <button onClick={() => onEdit(p)}>Edit</button>
            <button
              onClick={() => onDelete(p.id)}
              style={{ background: "#ef4444", color: "white" }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
