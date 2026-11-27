import { useState } from 'react';
import { useApp } from '../context/AppContext';

const empty = { title: '', author: '', contact: '', comment: '' };

export default function ApplyForm() {
  const { addRequest, requests, notify } = useApp();
  const [f, setF] = useState(empty);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = () => {
    if (!f.title.trim() || !f.contact.trim()) return notify('Кітап атауы мен байланыс деректерін толтырыңыз');
    addRequest(f);
    setF(empty);
  };

  return (
    <>
      <h1>Өтінім беру</h1>
      <p className="muted">Каталогта жоқ кітапты сұраңыз — біз оны қорға қосуға тырысамыз.</p>
      <div className="form">
        <label>Кітап атауы<input value={f.title} onChange={set('title')} /></label>
        <label>Авторы<input value={f.author} onChange={set('author')} /></label>
        <label>Email немесе телефон<input value={f.contact} onChange={set('contact')} /></label>
        <label>Түсініктеме<textarea value={f.comment} onChange={set('comment')} /></label>
        <button className="btn" onClick={submit}>Жіберу</button>
      </div>
      <h2>Менің өтініштерім</h2>
      {requests.length === 0 && <p className="muted">Өтініш жоқ.</p>}
      {requests.map((r) => (
        <div className="order" key={r.id}>
          <div className="row"><strong>{r.title}</strong><span className="tag">{r.status}</span></div>
          <p className="muted">{r.author} · {r.date}</p>
        </div>
      ))}
    </>
  );
}
