import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchCategoyesFilm } from '../../Redux/Slices/moviesSlice';

function FilterButtons() {
  const { filmsCategory } = useSelector((store) => store.movies);
  const dispatch = useDispatch();

  const [active, changeActive] = useState('All');

  function categoryButtonLogic(value) {
    changeActive(value);
    dispatch(searchCategoyesFilm(value));
  }
  return (
    <div className="filter__buttons">
      <button
        onClick={() => categoryButtonLogic('All')}
        className={active === 'All' ? 'active' : ''}
      >
        All
      </button>
      {filmsCategory.map((value, index) => (
        <button
          onClick={() => categoryButtonLogic(value)}
          key={index}
          className={value === active ? 'active' : ''}
        >
          {value}
        </button>
      ))}
    </div>
  );
}
export default FilterButtons;
