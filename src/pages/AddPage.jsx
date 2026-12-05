import { useNavigate } from 'react-router-dom';
import MovieForm from '../components/MovieForm';

export default function AddPage({ onAdd }) {
  const navigate = useNavigate();

  const handleAdd = (data) => {
    onAdd(data);
    navigate('/');
  };

  return (
    <section>
      <h2>Додати запис</h2>
      <MovieForm onSubmit={handleAdd} />
    </section>
  );
}