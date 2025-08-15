import { useState } from 'react';

function FilterCategories() {
  let filterCategories = ['Popular', 'Novelty', 'Featured', 'Short films'];
  const [status, changeStatus] = useState('Popular');
  return (
    <div id="categoryes" className="filter__categoryes anchor">
      <div className="filter__categoryes-flex">
        {filterCategories.map((categorye, index) => (
          <div
            onClick={() => {
              changeStatus(categorye);
            }}
            className={`filter__categoryes-item ${categorye === status ? 'active-category' : ''}`}
          >
            key={index}
            <p>{categorye}</p>
            <span></span>
          </div>
        ))}
      </div>
      <span></span>
    </div>
  );
}
export default FilterCategories;
