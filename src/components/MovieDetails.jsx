import StarRating from './StarRating';

export default function MovieDetails({ movie, onToggle, onRate, onEdit, onDelete }) {
  return (
    <div className="details">
      <h2>{movie.title}</h2>
      <p><b>Жанр:</b> {movie.genre}</p>
      <p><b>Рік випуску:</b> {movie.year}</p>
      <p><b>Режисер:</b> {movie.director}</p>
      <p><b>Статус:</b> {movie.watched ? 'Переглянуто' : 'Заплановано'}</p>
      <p><b>Рейтинг:</b></p>
      <StarRating value={movie.rating} onChange={(r) => onRate(movie.id, r)} />
      <div className="card-actions">
        <button onClick={() => onToggle(movie.id)}>Змінити статус</button>
        <button onClick={onEdit}>Редагувати</button>
        <button className="delete-btn" onClick={onDelete}>Видалити</button>
      </div>
    </div>
  );
}