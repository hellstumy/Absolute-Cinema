import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
  films: [],
  filmsCategory: [],
  searchFilm: {
    film: null,
    error: null,
    status: 'loading',
  },
  filtredMovies: [],
  filteredMoviesCategories: [],
};

export const fetchMovies = createAsyncThunk('movie/fetchmovie', () => {
  return axios
    .get('https://688d1e71cd9d22dda5cf7ac4.mockapi.io/films')
    .then((response) => {
      console.log(response);
      return response.data;
    })
    .catch((error) => {
      switch (error.status) {
        case 404:
          console.error('Произошла ошибка сервера');
          break;

        default:
          break;
      }
      console.error(error);
      throw error;
    });
});

const MoviesSlice = createSlice({
  name: 'movie',
  initialState,
  reducers: {
    searchFilmInState: (state, action) => {
      const id = action.payload;
      if (state.films.length > 0) {
        const searchFilm = state.films.find((film) => film.id === id);
        state.searchFilm.film = searchFilm || null;
        state.searchFilm.status = 'fulfilled';
      } else {
        state.searchFilm.film = null;
        state.searchFilm.status = 'loading';
      }
    },
    filterMovies: (state, action) => {
      const searchTerm = action.payload.trim().toLowerCase();

      if (!searchTerm) {
        state.filteredMovies = [];
        return;
      }

      state.filteredMovies = state.films.filter((movie) =>
        movie.title.toLowerCase().includes(searchTerm)
      );
    },
    searchCategoyesFilm: (state, action) => {
      if (action.payload === 'All') {
        state.filteredMoviesCategories = [];
      }
      const SearchFilms = state.films.filter((value) =>
        value.category.includes(action.payload)
      );
      state.filteredMoviesCategories = SearchFilms;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        console.log('Loading movies...');
        state.status = 'loading';
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        console.log('Movies loaded successfully:', action.payload);
        state.films = action.payload;
        state.filmsCategory = [
          ...new Set(action.payload.flatMap((value) => value.category)),
        ];
        state.status = 'fulfilled';
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        console.error('Failed to load movies:', action.error.message);
        state.status = 'loading';
        state.errors = action.error.message;
      });
  },
});

export default MoviesSlice.reducer;
export const { searchFilmInState, filterMovies, searchCategoyesFilm } =
  MoviesSlice.actions;
