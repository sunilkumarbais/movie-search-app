import MovieCard from "./MovieCard";
import "./MovieList.css";

export default function MovieList({ movies }) {
  return (
    <div className="grid">
      {movies.map((m) => (
        <MovieCard key={m.imdbID} movie={m} />
      ))}
    </div>
  );
}
