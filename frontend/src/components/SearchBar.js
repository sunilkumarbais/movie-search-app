import "./SearchBar.css";

export default function SearchBar({ query, setQuery, onSearch }) {
  const handleKey = (e) => {
    if (e.key === "Enter") onSearch();
  };

  return (
    <div className="search">
      <input
        value={query}
        placeholder="Search movies (e.g., Batman)"
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKey}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}
