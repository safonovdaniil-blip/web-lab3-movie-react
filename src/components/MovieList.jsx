import MovieCard from './MovieCard';

export default function MovieList({ movies, onToggle, onRate, onDelete }) {
  if (movies.length === 0) {
    return <p className="empty">Записів не знайдено</p>;
  }
  return (
    <div className="grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onToggle={onToggle} onRate={onRate} onDelete={onDelete} />
      ))}
    </div>
  );
}