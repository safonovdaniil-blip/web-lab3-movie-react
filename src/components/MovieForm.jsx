import { useState } from 'react';
import { GENRES } from '../data';

const rules = {
  title: { re: /^[\p{L}\d][\p{L}\d\s:'’",.!?&()-]{0,99}$/u, msg: 'Назва: 1–100 символів (літери, цифри, розділові знаки)' },
  genre: { re: new RegExp('^(' + GENRES.join('|') + ')$'), msg: 'Оберіть жанр зі списку' },
  year: { re: /^(18[89]\d|19\d{2}|20\d{2})$/, msg: 'Рік: чотири цифри, від 1880 до 2099' },
  director: { re: /^[\p{L}][\p{L}\s.'’-]{1,59}$/u, msg: 'Режисер: лише літери, 2–60 символів' },
};

const emptyForm = { title: '', genre: '', year: '', director: '', status: 'planned' };

export default function MovieForm({ initialValues = emptyForm, onSubmit, submitLabel = 'Додати' }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    for (const [name, rule] of Object.entries(rules)) {
      if (!rule.re.test(String(values[name]).trim())) newErrors[name] = rule.msg;
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      title: values.title.trim(),
      genre: values.genre,
      year: Number(values.year),
      director: values.director.trim(),
      watched: values.status === 'watched',
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="title">Назва</label>
        <input id="title" name="title" value={values.title} onChange={handleChange}
               className={errors.title ? 'error' : ''} placeholder="12 розгніваних чоловіків" />
        <span className="error-msg">{errors.title}</span>
      </div>
      <div className="field">
        <label htmlFor="genre">Жанр</label>
        <select id="genre" name="genre" value={values.genre} onChange={handleChange}
                className={errors.genre ? 'error' : ''}>
          <option value="">— оберіть —</option>
          {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <span className="error-msg">{errors.genre}</span>
      </div>
      <div className="field">
        <label htmlFor="year">Рік випуску</label>
        <input id="year" name="year" value={values.year} onChange={handleChange}
               className={errors.year ? 'error' : ''} placeholder="1957" />
        <span className="error-msg">{errors.year}</span>
      </div>
      <div className="field">
        <label htmlFor="director">Режисер</label>
        <input id="director" name="director" value={values.director} onChange={handleChange}
               className={errors.director ? 'error' : ''} placeholder="Сідні Люмет" />
        <span className="error-msg">{errors.director}</span>
      </div>
      <div className="field">
        <label htmlFor="status">Статус перегляду</label>
        <select id="status" name="status" value={values.status} onChange={handleChange}>
          <option value="planned">Заплановано</option>
          <option value="watched">Переглянуто</option>
        </select>
      </div>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}