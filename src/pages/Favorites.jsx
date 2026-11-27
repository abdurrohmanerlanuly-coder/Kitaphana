import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/Card';

export default function Favorites() {
  const { books, favorites } = useApp();
  const list = books.filter((b) => favorites.includes(b.id));
  return (
    <>
      <h1>Таңдаулылар</h1>
      {list.length === 0 ? <p className="muted">Әзірге бос. <Link to="/list">Каталогқа өту</Link></p> : <div className="grid">{list.map((b) => <Card key={b.id} book={b} />)}</div>}
    </>
  );
}
