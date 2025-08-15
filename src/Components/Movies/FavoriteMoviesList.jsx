import MoviesCard from './MoviesCard';

const FavoriteMoviesList = ({ favorites = [] }) => {
  let moviesToShow = [];
  if (favorites.filteredMovies.length > 0) {
    moviesToShow = favorites.filteredMovies.filter((searchFilms) => {
      return favorites.favoritesMovies.some(
        (searchTitle) => searchTitle.title === searchFilms.title
      );
    });
  } else if (favorites.filteredMoviesCategories.length > 0) {
    moviesToShow = favorites.filteredMoviesCategories.filter((searchFilms) => {
      return favorites.favoritesMovies.some(
        (searchTitle) => searchTitle.title === searchFilms.title
      );
    });
  } else if (favorites.favoritesMovies.length === 0) {
    return <p>У вас нет избранных фильмов</p>;
  } else {
    moviesToShow = favorites.favoritesMovies;
  }

  // if (favorites.favoritesMovies.length === 0) {
  //   return <p>У вас нет избранных фильмов</p>;
  // }
  return moviesToShow.map((value, index) => (
    <MoviesCard key={index} {...value} />
  ));
};
export default FavoriteMoviesList;
// favoritesMovies, filteredMovies, filteredMoviesCategories
