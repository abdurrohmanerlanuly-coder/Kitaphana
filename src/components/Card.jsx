import { Link } from 'react-router-dom';
import { useApp, fmtPrice } from '../context/AppContext';
import BookCover from './BookCover';

export default function Card({ book }) {
  const { favorites, toggleFavorite, addToCart } = useApp();
  const liked = favorites.includes(book.id);
  return (
    <div className="card">
      <button className={liked ? 'heart active' : 'heart'} onClick={() => toggleFavorite(book.id)} aria-label="Таңдаулыларға қосу">
        {liked ? '♥' : '♡'}
      </button>
      <Link to={`/book/${book.id}`}><BookCover book={book} /></Link>
      <div className="card-body">
        <span className="tag">{book.category}</span>
        <h3>{book.title}</h3>
        <p className="muted">{book.author}</p>
        <p className="stars">{'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}</p>
        <div className="row">
          <strong className="price">{fmtPrice(book.price)}</strong>
          <button className="btn small" onClick={() => addToCart(book)}>Себетке</button>
        </div>
        <Link to={`/book/${book.id}`} className="more">Толығырақ →</Link>
      </div>
    </div>
  );
}
