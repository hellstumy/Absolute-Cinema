import { useDispatch } from 'react-redux';
import Rating from '../Rating';
import {
  addFavoritesMovie,
  removeFavoritesMovie,
} from '../../../Redux/Slices/FavoritesSlice';

function MainInfoLeft(props) {
  console.log(props);
  const dataFilm = props.filmInfo.film;
  const dispatch = useDispatch();
  return (
    <div className="main__info-left">
      <button
        onClick={() => dispatch(addFavoritesMovie(dataFilm))}
        className="main__info-left-favorite"
        aria-label="Добавить в избранное"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
             2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09
             C13.09 3.81 14.76 3 16.5 3
             19.58 3 22 5.42 22 8.5
             c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </button>
      <button
        onClick={() => dispatch(removeFavoritesMovie(dataFilm))}
        className="main__info-left-favorite"
      >
        UF
      </button>
      <div className="main__info-left-title">
        <p>{dataFilm.title}</p>
        <Rating />
      </div>
      <div className="main__info-left-categoryes">
        {dataFilm.categoryes.map((value, index) => (
          <>
            <p key={index}>{value}</p>
          </>
        ))}
      </div>
      <div className="main__info-left-about">
        <p>Description</p>
        <p>{dataFilm.description}</p>
      </div>
    </div>
  );
}
export default MainInfoLeft;
