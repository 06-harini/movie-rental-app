# Project Flow — DarkFlix (demo)

## Overview

Purpose: A small React app to search OMDb movies, view details, add rentals to a cart, and manage favorites and a watchlist.

---

## Boot & Providers

- Entry point: Renders the app inside router and context providers: [demo/src/index.js](demo/src/index.js).
  - Order: `BrowserRouter` → `CartProvider` → `FavoriteProvider` → `App`.

---

## Top-level layout & routing

- App shell: `App` composes `NavBar`, route outlet, and `Footer` ([demo/src/App.js](demo/src/App.js)).
- Routing: `AppRoutes` defines routes and a `PrivateRoute` guard that checks `localStorage.user` ([demo/src/pages/router.jsx](demo/src/pages/router.jsx)).
  - Public routes: `/` (Home), `/movie/:id`, `/login`.
  - Protected routes: `/cart`, `/favorites`, `/watchlist` (redirect to `/login` when not authenticated).

---

## Data layer (API)

- API helper: `fetchMovies(query, page, type)` and `fetchMovieDetails(id)` call OMDb via axios ([demo/src/api/Api.js](demo/src/api/Api.js)).
  - `fetchMovies` uses the `s=` search endpoint and supports paging.
  - `fetchMovieDetails` uses `i=` to fetch full movie details used to enrich search results.

---

## State management & persistence

- Cart context: `CartProvider` exposes `cart`, `addToCart`, `removeFromCart`, `clearCart`, `updateItem` and syncs to `localStorage` ([demo/src/context/CartContext.jsx](demo/src/context/CartContext.jsx)).
- Favorites & Watchlist context: `FavoriteProvider` exposes `favorites`, `watchlist`, `toggleFavorite`, `toggleWatchlist` and persists both lists to `localStorage` ([demo/src/context/FavoriteContext.jsx](demo/src/context/FavoriteContext.jsx)).
- Auth: A logged-in user is stored as a JSON object in `localStorage.user`; used by `NavBar` and `PrivateRoute`.

---

## Key pages & components

- Home page ([demo/src/pages/Home.jsx](demo/src/pages/Home.jsx)):
  - Default search (initial query set to "avengers").
  - Enter to search; recent searches saved in `localStorage`.
  - Uses `fetchMovies` then `fetchMovieDetails` for each result to build detailed movie list.
  - Client-side sorting (Rating / Year / Votes) and pagination via "Load more" using `totalResults`.
  - Renders `MovieCard` and calls `addToCart` from `CartContext`.

- MovieCard ([demo/src/components/MovieCard.jsx](demo/src/components/MovieCard.jsx)):
  - Shows poster, title, meta; favorite toggle via `useFavorites`; "Quick Rent" calls `onAdd(movie)`.

- NavBar ([demo/src/components/NavBar.jsx](demo/src/components/NavBar.jsx)):
  - Shows counts for favorites, watchlist, and cart; displays login/logout button and username from `localStorage.user`.

- Other pages: `MovieDetails`, `Cart`, `Favorites`, `WatchList`, `Login` — routed in `AppRoutes`; protected pages require login.

---

## User interactions & typical flow

1. App loads → contexts hydrate from `localStorage` → Home page shown.
2. User enters a query + Enter → `Home` calls `fetchMovies(query, page)` → calls `fetchMovieDetails` for each returned `imdbID` → updates `movies` state with detailed objects.
3. User clicks "Quick Rent" on a `MovieCard` → `addToCart(movie)` updates `cart` and persists to `localStorage`.
4. User toggles favorite/watchlist → `FavoriteProvider` updates lists and persists to `localStorage`.
5. Navigating to `/cart`, `/favorites`, or `/watchlist` triggers `PrivateRoute`; unauthenticated users are redirected to `/login`.

---

## Persistence keys in `localStorage`

- `cart`
- `favorites`
- `watchlist`
- `recentSearches`
- `user`

---

## Where to look in code

- Entry: [demo/src/index.js](demo/src/index.js)
- Routing: [demo/src/pages/router.jsx](demo/src/pages/router.jsx)
- API: [demo/src/api/Api.js](demo/src/api/Api.js)
- Cart context: [demo/src/context/CartContext.jsx](demo/src/context/CartContext.jsx)
- Favorite/watchlist context: [demo/src/context/FavoriteContext.jsx](demo/src/context/FavoriteContext.jsx)
- Home page: [demo/src/pages/Home.jsx](demo/src/pages/Home.jsx)
- Movie card: [demo/src/components/MovieCard.jsx](demo/src/components/MovieCard.jsx)
- Nav bar: [demo/src/components/NavBar.jsx](demo/src/components/NavBar.jsx)

---

## Run instructions

From the project root (where `package.json` lives):

```bash
npm install
npm start
```

---

## Next steps (suggestions)

- Add tests for API helpers and context behavior.
- Add better error and loading UX in `MovieDetails` and `Home`.
- Replace in-code API key with an environment variable for security.

---

Generated on: 2026-03-15
