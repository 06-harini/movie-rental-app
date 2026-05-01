import axios from "axios";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

/**
 * Search movies (uses `s=`) - returns { Search: [], totalResults }
 * Supports page and type (movie/series/episode)
 */
export const fetchMovies = async (query, page = 1, type = "") => {
  if (!query) return { Search: [], totalResults: 0 };
  try {
    const params = { s: query, apikey: API_KEY, page };
    if (type) params.type = type;
    const { data } = await axios.get(BASE_URL, { params });
    if (data.Response === "False") return { Search: [], totalResults: 0 };
    return { Search: data.Search || [], totalResults: Number(data.totalResults || 0) };
  } catch (error) {
    console.error("Error fetching movies:", error);
    return { Search: [], totalResults: 0 };
  }
};

/**
 * Fetch full details for a single movie by imdbID
 */
export const fetchMovieDetails = async (id) => {
  if (!id) return null;
  try {
    const { data } = await axios.get(BASE_URL, {
      params: { i: id, apikey: API_KEY, plot: "full" },
    });
    if (data.Response === "False") return null;
    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
};
