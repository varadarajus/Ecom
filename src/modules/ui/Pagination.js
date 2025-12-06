function Pagination({ page, setPage, totalPages }) {
  return (
    <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  )
}

export default Pagination
