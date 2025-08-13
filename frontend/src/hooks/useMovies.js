import { useState, useMemo } from "react";
import axios from "axios";

export default function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const API_BASE = useMemo(() => {
    const base = process.env.REACT_APP_API_BASE;
    return base && base.trim() ? base.trim() : "http://localhost:5000";
  }, []);

  const fetchMovies = async (query, pageNum = 1) => {
    if (!query.trim()) return;
    try {
      setLoading(true);
      setError("");
      const { data } = await axios.get(`${API_BASE}/api/search`, {
        params: { q: query, page: pageNum }
      });
      if (data.Response === "True") {
        setMovies(data.Search || []);
        setTotal(parseInt(data.totalResults || "0", 10));
        setPage(pageNum);
      } else {
        setMovies([]);
        setTotal(0);
        setError(data.Error || "No results found");
      }
    } catch (e) {
      setError("Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  };

  const pagesCount = Math.max(1, Math.ceil(total / 10));

  return {
    movies,
    loading,
    error,
    page,
    pagesCount,
    total,
    fetchMovies
  };
}
