import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/books';
import { optimizeImage, blobToDataUrl } from '../lib/image';
import { supabaseEnabled, uploadCover } from '../lib/supabase';

const empty = { title: '', author: '', category: CATEGORIES[0], price: 3000, year: 2024, pages: 200, publisher: '', lang: 'Қазақша', desc: '' };
const kb = (n) => (n / 1024).toFixed(0) + ' KB';

export default function Admin() {
  const { books, addBook, deleteBook, notify } = useApp();
  const [auth, setAuth] = useState(false);
  const [pin, setPin] = useState('');
  const [form, setForm] = useState(empty);
  const [img, setImg] = useState(null); // оңтайландырылған сурет
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Демо-нұсқа: PIN клиентте тексеріледі. Өндірісте Supabase Auth + RLS қолдану керек.
  if (!auth) {
    return (
      <div className="form">
        <h1>Әкімші панелі</h1>
        <input type="password" placeholder="PIN-код" value={pin} onChange={(e) => setPin(e.target.value)} />
        <button className="btn" onClick={() => (pin === 'admin123' ? setAuth(true) : notify('PIN қате'))}>Кіру</button>
      </div>
    );
  }

  const pick = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try { setImg(await optimizeImage(file)); } catch { notify('Суретті өңдеу мүмкін болмады'); }
  };

  const submit = async () => {
    if (!form.title.trim() || !form.author.trim()) return notify('Атауы мен авторын толтырыңыз');
    setBusy(true);
    try {
      let image = null;
      if (img) image = supabaseEnabled ? await uploadCover(img.blob, `${Date.now()}.webp`) : await blobToDataUrl(img.blob);
      await addBook({ ...form, price: +form.price, year: +form.year, pages: +form.pages, hue: Math.floor(Math.random() * 360), image });
      setForm(empty); setImg(null);
    } catch (err) { notify(err.message); }
    setBusy(false);
  };

  return (
    <>
      <h1>Әкімші панелі</h1>
      <p className="muted">Режим: {supabaseEnabled ? 'Supabase (бұлт)' : 'LocalStorage (жергілікті)'}</p>
      <div className="form">
        <h3>Жаңа кітап қосу</h3>
        <input placeholder="Атауы" value={form.title} onChange={set('title')} />
        <input placeholder="Авторы" value={form.author} onChange={set('author')} />
        <select value={form.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <div className="row-gap">
          <input type="number" placeholder="Бағасы ₸" value={form.price} onChange={set('price')} />
          <input type="number" placeholder="Жылы" value={form.year} onChange={set('year')} />
          <input type="number" placeholder="Беттер" value={form.pages} onChange={set('pages')} />
        </div>
        <input placeholder="Баспа" value={form.publisher} onChange={set('publisher')} />
        <textarea placeholder="Сипаттамасы" value={form.desc} onChange={set('desc')} />
        <label>Мұқаба суреті<input type="file" accept="image/*" onChange={pick} /></label>
        {img && <p className="ok">Оңтайландырылды: {kb(img.before)} → {kb(img.after)} (WebP, {img.width}×{img.height})</p>}
        <button className="btn" disabled={busy} onClick={submit}>{busy ? 'Жүктелуде...' : 'Қосу'}</button>
      </div>

      <h3>Кітаптар тізімі ({books.length})</h3>
      {books.map((b) => (
        <div className="order row" key={b.id}>
          <div><strong>{b.title}</strong><p className="muted">{b.author} · {b.category} · {b.price} ₸</p></div>
          <button className="btn small danger" onClick={() => window.confirm('Өшіруге сенімдісіз бе?') && deleteBook(b.id)}>Өшіру</button>
        </div>
      ))}
    </>
  );
}
