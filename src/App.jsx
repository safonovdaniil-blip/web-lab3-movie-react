import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DetailsPage from './pages/DetailsPage';
import AddPage from './pages/AddPage';
import { initialMovies } from './data';

export default function App() {
  const [movies, setMovies] = useState(initialMovies);

  const addMovie = (data) =>
    setMovies((prev) => [...prev, { ...data, id: Date.now(), rating: 0 }]);

  const updateMovie = (id, changes) =>
    setMovies((prev) => prev.map((m) => (m.id === id ? { ...m, ...changes } : m)));

  const deleteMovie = (id) =>
    setMovies((prev) => prev.filter((m) => m.id !== id));

  const toggleWatched = (id) =>
    setMovies((prev) => prev.map((m) => (m.id === id ? { ...m, watched: !m.watched } : m)));

  const rateMovie = (id, rating) => updateMovie(id, { rating });

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={<HomePage movies={movies} onToggle={toggleWatched} onRate={rateMovie} onDelete={deleteMovie} />}
          />
          <Route path="/movies/new" element={<AddPage onAdd={addMovie} />} />
          <Route
            path="/movies/:id"
            element={
              <DetailsPage
                movies={movies}
                onUpdate={updateMovie}
                onDelete={deleteMovie}
                onToggle={toggleWatched}
                onRate={rateMovie}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}