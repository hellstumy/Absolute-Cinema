import { createSlice } from '@reduxjs/toolkit';

function loadFavoritesMovies() {
  const dataLocal = localStorage.getItem('favoritesMovies');
  try {
    const parseData = dataLocal ? JSON.parse(dataLocal) : [];
    return Array.isArray(parseData) ? parseData : [];
  } catch {
    return [];
  }
}

const initialState = {
  favoritesMovies: loadFavoritesMovies(),
  status: 'loading',
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavoritesMovie: (state, action) => {
      const dataFilm = action.payload;
      const isAlreadyFavorite = state.favoritesMovies.some(
        (movie) => movie.id === dataFilm.id
      );
      if (!isAlreadyFavorite) {
        state.favoritesMovies.push(dataFilm);
        localStorage.setItem(
          'favoritesMovies',
          JSON.stringify(state.favoritesMovies)
        );
      }
    },
    removeFavoritesMovie: (state, action) => {
      const dataFilm = action.payload;
      state.favoritesMovies = state.favoritesMovies.filter(
        (movie) => movie.id !== dataFilm.id
      );
      localStorage.setItem(
        'favoritesMovies',
        JSON.stringify(state.favoritesMovies)
      );
    },
  },
});

export const { addFavoritesMovie, removeFavoritesMovie } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;
