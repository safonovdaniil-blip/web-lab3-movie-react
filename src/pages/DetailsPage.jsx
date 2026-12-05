import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import MovieDetails from '../components/MovieDetails';
import MovieForm from '../components/MovieForm';

export default function DetailsPage({ movies, onUpdate, onDelete, onToggle, onRate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <section>
        <p>Фільм не знайдено.</p>
        <Link to="/">← До каталогу</Link>
      </section>
    );
  }

  const handleDelete = () => {
    onDelete(movie.id);
    navigate('/');
  };

  const handleUpdate = (data) => {
    onUpdate(movie.id, data);
    setEditing(false);
  };

  return (
    <section>
      <Link to="/">← До каталогу</Link>
      {editing ? (
        <>
          <h2>Редагувати запис</h2>
          <MovieForm
            initialValues={{
              title: movie.title,
              genre: movie.genre,
              year: String(movie.year),
              director: movie.director,
              status: movie.watched ? 'watched' : 'planned',
            }}
            onSubmit={handleUpdate}
            submitLabel="Зберегти"
          />
          <button className="secondary" onClick={() => setEditing(false)}>Скасувати</button>
        </>
      ) : (
        <MovieDetails
          movie={movie}
          onToggle={onToggle}
          onRate={onRate}
          onEdit={() => setEditing(true)}
          onDelete={handleDelete}
        />
      )}
    </section>
  );
}