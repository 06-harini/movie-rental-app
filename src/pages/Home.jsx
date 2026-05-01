// src/pages/Home.jsx
import React, { useEffect, useMemo, useState } from "react";
import { fetchMovies, fetchMovieDetails } from "../api/Api";
import MovieCard from "../components/MovieCard";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoriteContext";
import { FaSearch, FaFilm } from "react-icons/fa";

/**
 * Home
 * - Search (Enter)
 * - Recent searches (localStorage)
 * - Pagination (Load more)
 * - Sorting (Rating / Year / Votes) — applied after details fetched
 */

const SORTS = ["Default", "Rating", "Year", "Votes"];

const Home = () => {
  const { addToCart } = useCart();
  const { favorites } = useFavorites();

  const [query, setQuery] = useState("avengers");
  const [movies, setMovies] = useState([]); // detailed movie objects
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState("Default");
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recentSearches") || "[]");
    } catch {
      return [];
    }
  });

  const addRecentSearch = (q) => {
    if (!q) return;
    setRecentSearches((prev) => {
      const next = [q, ...prev.filter((p) => p !== q)].slice(0, 8);
      localStorage.setItem("recentSearches", JSON.stringify(next));
      return next;
    });
  };

  const loadMovies = async (q, pageToLoad = 1) => {
    if (!q) return;
    setLoading(true);
    try {
      const { Search, totalResults } = await fetchMovies(q, pageToLoad);
      if (!Search || Search.length === 0) {
        if (pageToLoad === 1) setMovies([]);
        setTotalResults(0);
        setLoading(false);
        return;
      }
      // fetch details for each result
      const detailed = await Promise.all(Search.map((s) => fetchMovieDetails(s.imdbID)));
      setMovies((prev) => (pageToLoad === 1 ? detailed.filter(Boolean) : [...prev, ...detailed.filter(Boolean)]));
      setTotalResults(totalResults);
      setPage(pageToLoad);
    } catch (err) {
      console.error(err);
      setMovies([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // initial load
    loadMovies(query, 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearchEnter = () => {
    const q = query.trim();
    if (!q) return;
    addRecentSearch(q);
    loadMovies(q, 1);
  };

  const handleLoadMore = () => {
    const next = page + 1;
    const totalPages = Math.ceil(totalResults / 10);
    if (next > totalPages) return;
    loadMovies(query.trim(), next);
  };

  

  const filtered = useMemo(() => movies.filter(Boolean), [movies]);

  const sorted = useMemo(() => {
    const clone = [...filtered];
    if (sortBy === "Rating") {
      clone.sort((a, b) => (parseFloat(b.imdbRating || 0) - parseFloat(a.imdbRating || 0)));
    } else if (sortBy === "Year") {
      clone.sort((a, b) => (parseInt(b.Year || 0) - parseInt(a.Year || 0)));
    } else if (sortBy === "Votes") {
      const mapVotes = (x) => parseInt((x?.imdbVotes || "0").replace(/,/g, "")) || 0;
      clone.sort((a, b) => (mapVotes(b) - mapVotes(a)));
    }
    return clone;
  }, [filtered, sortBy]);

  return (
    <div className="page home-page">
      <div className="search-row">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleSearchEnter(); }}
            placeholder="Search movies, actors, titles (press Enter)"
            list="recent-searches"
          />
          <datalist id="recent-searches">
            {recentSearches.map((r) => <option key={r} value={r} />)}
          </datalist>
        </div>

        <div className="controls">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            {SORTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="empty">Loading movies…</div>
      ) : sorted.length === 0 ? (
        <div className="empty">
          <FaFilm size={28} style={{ marginBottom: 8 }} />
          No movies found
        </div>
      ) : (
        <>
          <div className="grid">
            {sorted.map((m) => <MovieCard key={m.imdbID} movie={m} onAdd={(m) => { addToCart(m); alert(`${m.Title} added to cart.`); }} />)}
          </div>

          {movies.length < totalResults && (
            <div style={{ textAlign: "center", marginTop: 20 }}>
              <button className="btn" onClick={handleLoadMore}>Load more</button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
