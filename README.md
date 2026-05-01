# DarkFlix - Movie Rental React Application

## Overview
DarkFlix is a React web application designed to allow users to search for movies, view detailed information, add movie rentals to a shopping cart, and manage personal favorites and watchlists. The app interacts with the OMDb API to fetch real-time movie data.

## Project Flow

1. **Boot & Initialization**: 
   The application initializes in `src/index.js`, where the app is wrapped with `BrowserRouter` for routing, and several context providers (`CartProvider`, `FavoriteProvider`) for global state management.
   
2. **User Interaction & Data Fetching**:
   - When the user visits the Home page (`src/pages/Home.jsx`), the application fetches movie data using the `fetchMovies` API helper (defaulting to a query like "avengers").
   - For each movie result, `fetchMovieDetails` is called to enrich the search results with detailed information like ratings, type, and plot.
   - Users can search for movies by typing into the search bar, with recent searches saved in `localStorage`.
   - The Home page displays movies using the `MovieCard` component, allowing users to quickly rent a movie, add it to favorites, or view more details.

3. **State Management**:
   - Actions like "Quick Rent", toggling favorites, or adding to a watchlist trigger state updates in their respective Context APIs.
   - Both the `CartContext` and `FavoriteContext` listen to these changes and automatically persist the user's cart, favorites, and watchlist to `localStorage`.

4. **Routing & Authentication**:
   - The application uses `react-router-dom` defined in `src/pages/router.jsx`.
   - Public pages include Home (`/`), Movie Details (`/movie/:id`), and Login (`/login`).
   - Protected routes like Cart (`/cart`), Favorites (`/favorites`), and Watchlist (`/watchlist`) are guarded by a `PrivateRoute` component that checks for a logged-in user in `localStorage`. If unauthenticated, users are redirected to the Login page.

## Main Functions and Components

### Context Providers
- **`CartProvider`** (`src/context/CartContext.jsx`): Manages the shopping cart state. Exposes functions like `addToCart`, `removeFromCart`, `clearCart`, and `updateItem`.
- **`FavoriteProvider`** (`src/context/FavoriteContext.jsx`): Manages the user's favorites and watchlist. Exposes functions like `toggleFavorite` and `toggleWatchlist`.

### API Functions
Located in `src/api/Api.js`:
- **`fetchMovies(query, page, type)`**: Calls the OMDb API using the `s=` search endpoint to retrieve a list of movies based on a search query. It handles pagination and type filtering.
- **`fetchMovieDetails(id)`**: Fetches full details for a single movie using its `imdbID` via the `i=` endpoint on the OMDb API.

### Key Components & Pages
- **`Home.jsx`**: The main landing page. Handles search logic, client-side sorting (by Rating, Year, Votes), pagination (Load More), and renders `MovieCard`s.
- **`MovieCard.jsx`**: A reusable UI component that displays a movie's poster, title, and metadata. It includes buttons for "Quick Rent" and toggling favorite status.
- **`NavBar.jsx`**: The navigation bar displaying dynamic counts for the user's cart, favorites, and watchlist. It also handles user logout and displays the current username.
- **`AppRoutes`** (`src/pages/router.jsx`): The central routing component handling all navigation paths and route protection (`PrivateRoute`).

## LocalStorage Persistence Keys
The application heavily relies on `localStorage` to persist user data across sessions:
- `cart`: Shopping cart items
- `favorites`: Favorite movies
- `watchlist`: Movies saved to watch later
- `recentSearches`: History of user searches
- `user`: Authenticated user session data

## Setup & Installation

To run this project locally:

1. Navigate to the project directory:
   ```bash
   cd demo
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```

## Technologies Used
- React.js
- React Router DOM (Routing)
- Context API (State Management)
- Axios (HTTP Requests)
- Vanilla CSS (Styling)
