import { Link } from 'react-router-dom';
import StarRating from './StarRating';

export default function MovieCard({ movie, onToggle, onRate, onDelete }) {
  const status = movie.watched ? 'watched' : 'planned';

  return (
    <article className={`card ${status}`}>
      <h3><Link to={`/movies/${movie.id}`}>{movie.title}</Link></h3>
      <p>{movie.genre} • {movie.year}</p>
      <p>Режисер: {movie.director}</p>
      <span className={`badge ${status}`}>{movie.watched ? 'Переглянуто' : 'Заплановано'}</span>
      <StarRating value={movie.rating} onChange={(r) => onRate(movie.id, r)} />
      <div className="card-actions">
        <button onClick={() => onToggle(movie.id)}>Змінити статус</button>
        <button className="delete-btn" onClick={() => onDelete(movie.id)}>Видалити</button>
      </div>
    </article>
  );
}