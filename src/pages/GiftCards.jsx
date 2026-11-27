import { useState } from 'react';
import { useApp, fmtPrice } from '../context/AppContext';

const AMOUNTS = [5000, 10000, 20000, 50000];

export default function GiftCards() {
  const { giftCards, buyGiftCard, redeemGiftCard, notify } = useApp();
  const [amount, setAmount] = useState(10000);
  const [to, setTo] = useState('');
  const [message, setMessage] = useState('');
  const [code, setCode] = useState('');

  const buy = () => {
    if (!to.trim()) return notify('Алушының email-ін жазыңыз');
    buyGiftCard({ amount, to, message });
    setTo(''); setMessage('');
  };

  return (
    <>
      <h1>Сыйлық карталары</h1>
      <p className="muted">Жақындарыңызға кітап әлемін сыйлаңыз.</p>
      <div className="gift-preview"><span>Kitaphana Gift Card</span><strong>{fmtPrice(amount)}</strong></div>
      <div className="chips-row">{AMOUNTS.map((a) => <button key={a} className={amount === a ? 'chip active' : 'chip'} onClick={() => setAmount(a)}>{fmtPrice(a)}</button>)}</div>
      <div className="form">
        <input type="email" placeholder="Алушының email-і" value={to} onChange={(e) => setTo(e.target.value)} />
        <textarea placeholder="Құттықтау мәтіні" value={message} onChange={(e) => setMessage(e.target.value)} />
        <button className="btn" onClick={buy}>Карта жасау</button>
      </div>

      <h2>Картаны әмиянға салу</h2>
      <div className="field-row">
        <input placeholder="Карта коды (GC-XXXXXX)" value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="btn small" onClick={() => redeemGiftCard(code)}>Қолдану</button>
      </div>

      <h2>Менің карталарым</h2>
      {giftCards.length === 0 && <p className="muted">Карта жоқ.</p>}
      {giftCards.map((g) => (
        <div className="order" key={g.code}>
          <div className="row"><strong>{g.code}</strong><span className={g.used ? 'bad' : 'ok'}>{g.used ? 'Қолданылған' : 'Белсенді'}</span></div>
          <p>{fmtPrice(g.amount)} · {g.to} · {g.date}</p>
          {g.message && <p className="muted">«{g.message}»</p>}
        </div>
      ))}
    </>
  );
}
