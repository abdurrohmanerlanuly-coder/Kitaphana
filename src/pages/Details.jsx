import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp, fmtPrice } from '../context/AppContext';
import BookCover from '../components/BookCover';
import FormatGuideModal from '../components/FormatGuideModal';
import { FORMATS } from '../data/books';

export default function Details() {
  const { id } = useParams();
  const { books, reviews, addReview, addToCart, favorites, toggleFavorite, notify } = useApp();
  const book = books.find((b) => String(b.id) === id);
  const [format, setFormat] = useState(FORMATS[0]);
  const [guide, setGuide] = useState(false);
  const [form, setForm] = useState({ author: '', rating: 5, text: '' });
  if (!book) return <p>Кітап табылмады. <Link to="/list">Каталогқа оралу</Link></p>;
  const list = reviews[book.id] || [];

  const submit = () => {
    if (!form.author.trim() || !form.text.trim()) return notify('Аты-жөніңіз бен пікіріңізді жазыңыз');
    addReview(book.id, { ...form, rating: Number(form.rating) });
    setForm({ author: '', rating: 5, text: '' });
  };

  return (
    <>
      <Link to="/list" className="muted">← Каталогқа оралу</Link>
      <div className="details">
        <BookCover book={book} />
        <div>
          <span className="tag">{book.category}</span>
          <h1>{book.title}</h1>
          <p className="muted">{book.author}</p>
          <p className="stars">{'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)} <span className="muted">5.0</span></p>
          <p className="big-price">{fmtPrice(book.price)}</p>
          <p>{book.desc}</p>
          <table className="spec">
            <tbody>
              <tr><td>Автор</td><td>{book.author}</td></tr>
              <tr><td>Баспа</td><td>{book.publisher}</td></tr>
              <tr><td>Тілі</td><td>{book.lang}</td></tr>
              <tr><td>Шыққан жылы</td><td>{book.year}</td></tr>
              <tr><td>Беттер саны</td><td>{book.pages}</td></tr>
              <tr><td>Қайтару кепілдігі</td><td>14 күн</td></tr>
            </tbody>
          </table>

          <h4>Формат</h4>
          <div className="chips-row">
            {FORMATS.map((f) => <button key={f} className={format === f ? 'chip active' : 'chip'} onClick={() => setFormat(f)}>{f}</button>)}
          </div>
          <button className="link-btn" onClick={() => setGuide(true)}>Форматты қалай таңдауға болады?</button>

          <div className="row-gap">
            <button className="btn" onClick={() => addToCart(book, format)}>Себетке қосу</button>
            <button className="btn outline" onClick={() => toggleFavorite(book.id)}>{favorites.includes(book.id) ? '♥ Таңдаулыда' : '♡ Таңдаулыға'}</button>
          </div>
        </div>
      </div>

      <section>
        <h2>Пікірлер ({list.length})</h2>
        <div className="review-form">
          <input placeholder="Аты-жөніңіз" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
          <select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}</select>
          <textarea placeholder="Пікіріңізді жазыңыз..." value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
          <button className="btn" onClick={submit}>Жіберу</button>
        </div>
        {list.map((r, i) => (
          <div className="review" key={i}>
            <strong>{r.author}</strong> <span className="stars">{'★'.repeat(r.rating)}</span><span className="muted"> · {r.date}</span>
            <p>{r.text}</p>
          </div>
        ))}
      </section>
      {guide && <FormatGuideModal onClose={() => setGuide(false)} />}
    </>
  );
}
