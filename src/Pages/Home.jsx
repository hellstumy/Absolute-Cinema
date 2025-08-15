import Banner from '../Components/Home/Banner';
import Filter from '../Components/Filter/Filter';
import MoviesList from '../Components/Movies/MoviesList';
import MoviesScroll from '../Components/Movies/MoviesScroll';

function Home() {
  return (
    <>
      <Banner />
      <div className="container">
        <Filter />
        <MoviesList />
        <MoviesScroll />
      </div>
    </>
  );
}
export default Home;
