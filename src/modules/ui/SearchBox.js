function SearchBox({ value, setValue, resetPage }) {
  return (
    <input
      value={value}
      onChange={e => { setValue(e.target.value); resetPage() }}
      placeholder="Search products"
      style={{ padding: 8, width: "100%", marginBottom: 20 }}
    />
  )
}

export default SearchBox