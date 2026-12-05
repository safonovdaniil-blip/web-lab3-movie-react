import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header>
      <h1>🎬 Каталог фільмів та серіалів</h1>
      <nav>
        <Link to="/">Каталог</Link>
        <Link to="/movies/new">Додати фільм</Link>
      </nav>
    </header>
  );
}