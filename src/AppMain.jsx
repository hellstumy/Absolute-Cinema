import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Components/Layout/Header.jsx';
import Footer from './Components/Layout/Footer.jsx';
import Home from './Pages/Home.jsx';
import Favorites from './Pages/Favorites.jsx';
import Movie from './Pages/Movie.jsx';
import { useDispatch } from 'react-redux';

import { useEffect } from 'react';
import { fetchMovies } from './Redux/Slices/moviesSlice.js';

function AppMain() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchMovies());
  }, []);
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/Movie/:id" element={<Movie />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default AppMain;
