import { useState, useMemo } from "react"
import ProductList from "./modules/products/ProductList"
import productsData from "./modules/products/productsData"
import SearchBox from "./modules/ui/SearchBox"
import Pagination from "./modules/ui/Pagination"

function App() {
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const limit = 4

  const filtered = useMemo(() => {
    return productsData.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
  }, [search])

  const totalPages = Math.ceil(filtered.length / limit)
  const start = (page - 1) * limit
  const current = filtered.slice(start, start + limit)

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1>Ecommerce Demo</h1>
      <SearchBox value={search} setValue={setSearch} resetPage={() => setPage(1)} />
      <ProductList products={current} />
      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </div>
  )
}

export default App
