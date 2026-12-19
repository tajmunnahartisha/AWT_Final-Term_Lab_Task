import { useStudents } from '../context/StudentContext'

function SearchBar() {
  const { query, setQuery } = useStudents()

  return (
    <input
      type="text"
      className="search-bar"
      placeholder="🔍 Search by name or major..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  )
}

export default SearchBar