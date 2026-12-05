import { useState } from 'react';
import MovieList from '../components/MovieList';
import { GENRES } from '../data';

export default function HomePage({ movies, onToggle, onRate, onDelete }) {
  const [genre, setGenre] = useState('');
  const visible = genre ? movies.filter((m) => m.genre === genre) : movies;

  return (
    <section>
      <div className="toolbar">
        <label>
          Жанр:
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="">Усі жанри</option>
            {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </label>
      </div>
      <MovieList movies={visible} onToggle={onToggle} onRate={onRate} onDelete={onDelete} />
    </section>
  );
}