import MoviesCard from './MoviesCard';

const MoviesCards = ({ films }) => {
  let moviesToShow = [];

  const filteredMovies = films?.filteredMovies || [];
  const filteredMoviesCategories = films?.filteredMoviesCategories || [];
  const allFilms = films?.films || [];

  if (filteredMovies.length > 0) {
    moviesToShow = filteredMovies;
  } else if (filteredMoviesCategories.length > 0) {
    moviesToShow = filteredMoviesCategories;
  } else {
    moviesToShow = allFilms;
  }

  return moviesToShow.map((value, index) => (
    <MoviesCard key={index} {...value} />
  ));
};

export default MoviesCards;
