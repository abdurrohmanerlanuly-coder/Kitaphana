import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/Card';
import { CATEGORIES } from '../data/books';

export default function List() {
  const { books } = useApp();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('Барлығы');
  const [sort, setSort] = useState('default');

  let result = books.filter((b) => (cat === 'Барлығы' || b.category === cat) && (b.title + ' ' + b.author).toLowerCase().includes(query.toLowerCase()));
  if (sort === 'asc') result = [...result].sort((a, b) => a.price - b.price);
  if (sort === 'desc') result = [...result].sort((a, b) => b.price - a.price);

  return (
    <>
      <h1>Каталог</h1>
      <div className="toolbar">
        <input placeholder="Кітап немесе автор бойынша іздеу..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Әдепкі</option>
          <option value="asc">Арзаннан қымбатқа</option>
          <option value="desc">Қымбаттан арзанға</option>
        </select>
      </div>
      <div className="chips-row">
        {['Барлығы', ...CATEGORIES].map((c) => (
          <button key={c} className={cat === c ? 'chip active' : 'chip'} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      {result.length === 0 ? <p className="muted">Ештеңе табылмады.</p> : <div className="grid">{result.map((b) => <Card key={b.id} book={b} />)}</div>}
    </>
  );
}
