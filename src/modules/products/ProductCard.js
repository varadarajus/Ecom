function ProductCard({ item }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 10, borderRadius: 8 }}>
      <img src={item.image} alt={item.name} style={{ width: "100%", height: 150, objectFit: "cover" }} />
      <h3>{item.name}</h3>
      <p>{item.desc}</p>
      <strong>₹{item.price}</strong>
    </div>
  )
}

export default ProductCard
