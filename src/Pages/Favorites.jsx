import Banner from '../Components/Favorites/Banner';
import FavoritesList from '../Components/Favorites/FavoritesList';
import Filter from '../Components/Filter/Filter';
import MoviesList from '../Components/Movies/MoviesList';
import MoviesScroll from '../Components/Movies/MoviesScroll';
function Favorites() {
  return (
    <>
      <Banner />
      <div className="container">
        <Filter />
        <div className="favorites_movies">
          <FavoritesList />
          <MoviesList />
        </div>
        <MoviesScroll />
      </div>
    </>
  );
}
export default Favorites;
