import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import ErrorMessage from "./components/ErrorMessage";
import useMovies from "./hooks/useMovies";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const { movies, loading, error, page, pagesCount, total, fetchMovies } = useMovies();

  return (
    <div className="app">
      <h1>🎬 Movie Search</h1>

      <SearchBar
        query={query}
        setQuery={setQuery}
        onSearch={() => fetchMovies(query, 1)}
      />

      {loading && <p className="muted">Loading...</p>}
      {error && <ErrorMessage message={error} />}

      <MovieList movies={movies} />

      {total > 10 && (
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => fetchMovies(query, page - 1)}>Prev</button>
          <span>
            Page {page} / {pagesCount}
          </span>
          <button disabled={page >= pagesCount} onClick={() => fetchMovies(query, page + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
