import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

// Кілт сөздерге негізделген кітап кеңесшісі (rule-based AI көмекші)
function reply(text, books) {
  const q = text.toLowerCase();
  const by = (c) => books.filter((b) => b.category === c).slice(0, 3);
  let found = [];
  let msg = '';
  if (/арзан|бюджет|тиімді/.test(q)) { found = [...books].sort((a, b) => a.price - b.price).slice(0, 3); msg = 'Ең қолжетімді бағадағы кітаптар:'; }
  else if (/балал|ертег|бала/.test(q)) { found = by('Балалар'); msg = 'Балаларға арналған кітаптар:'; }
  else if (/фантаст|болашақ|ғарыш/.test(q)) { found = by('Фантастика'); msg = 'Фантастикадан ұсынамын:'; }
  else if (/қазақ|абай|тарих/.test(q)) { found = by('Қазақ әдебиеті'); msg = 'Қазақ әдебиетінен таңдаулылар:'; }
  else if (/программ|python|алгоритм|оқулық|ғылым/.test(q)) { found = by('Оқулық'); msg = 'Оқулықтар мен ғылыми кітаптар:'; }
  else if (/классик|роман/.test(q)) { found = by('Классика'); msg = 'Классикалық шығармалар:'; }
  else if (/үздік|ең жақсы|танымал|рейтинг|сыйлық/.test(q)) { found = [...books].sort((a, b) => b.rating - a.rating).slice(0, 3); msg = 'Рейтингі ең жоғары кітаптар:'; }
  else {
    found = books.filter((b) => (b.title + b.author).toLowerCase().includes(q.trim())).slice(0, 3);
    msg = found.length ? 'Мына кітаптарды таптым:' : 'Түсінбедім 🙂 «классика», «фантастика», «балаларға», «арзан», «үздік» деп жазып көріңіз.';
  }
  return { msg, found };
}

export default function AIChatbot() {
  const { books } = useApp();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Сәлем! Мен Kitaphana көмекшісімін. Қандай кітап іздейсіз?', found: [] }]);

  const send = (text) => {
    if (!text.trim()) return;
    const r = reply(text, books);
    setMessages((m) => [...m, { from: 'user', text, found: [] }, { from: 'bot', text: r.msg, found: r.found }]);
    setInput('');
  };

  return (
    <>
      <button className="chat-fab" onClick={() => setOpen(!open)}>{open ? '✕' : '🤖'}</button>
      {open && (
        <div className="chat">
          <div className="chat-head">AI көмекші</div>
          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={m.from === 'bot' ? 'msg bot' : 'msg user'}>
                <p>{m.text}</p>
                {m.found.map((b) => (
                  <button key={b.id} className="chat-link" onClick={() => { navigate(`/book/${b.id}`); setOpen(false); }}>📖 {b.title} — {b.author}</button>
                ))}
              </div>
            ))}
          </div>
          <div className="chips">
            {['Үздік кітаптар', 'Фантастика', 'Балаларға', 'Арзан кітаптар'].map((c) => (
              <button key={c} className="chip" onClick={() => send(c)}>{c}</button>
            ))}
          </div>
          <div className="chat-input">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send(input)} placeholder="Сұрағыңызды жазыңыз..." />
            <button className="btn small" onClick={() => send(input)}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}
