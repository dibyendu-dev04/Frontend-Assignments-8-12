function SearchBar({ search, onSearchChange }) {
  return (
    <div className="search-box">
      <span>🔍</span>

      <input
        type="text"
        placeholder="Search for movies like Batman..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;