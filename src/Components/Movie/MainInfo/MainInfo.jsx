import { useParams } from 'react-router-dom';
import MainInfoLeft from './MainInfoLeft';
import MainInfoRight from './MainInfoRight';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import {
  fetchMovies,
  searchFilmInState,
} from '../../../Redux/Slices/moviesSlice';

function MainInfo() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { searchFilm, films } = useSelector((store) => store.movies);

  useEffect(() => {
    // Если фильмы не загружены — грузим
    if (films.length === 0) {
      dispatch(fetchMovies()).then(() => {
        dispatch(searchFilmInState(id));
      });
    } else {
      // Если фильмы уже есть, просто ищем
      dispatch(searchFilmInState(id));
    }
  }, [dispatch, id, films.length]);

  console.log(searchFilm);
  return (
    <div className="main__info">
      {searchFilm.status === 'loading' ? (
        <p></p>
      ) : (
        <MainInfoLeft filmInfo={{ ...searchFilm }} />
      )}

      <MainInfoRight filmInfo={{ ...searchFilm }} />
    </div>
  );
}
export default MainInfo;
