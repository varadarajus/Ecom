import ProductCard from "./ProductCard"

function ProductList({ products }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
      {products.map(p => (
        <ProductCard key={p.id} item={p} />
      ))}
    </div>
  )
}

export default ProductList
