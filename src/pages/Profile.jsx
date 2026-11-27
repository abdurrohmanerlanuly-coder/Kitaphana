import { useState } from 'react';
import { useApp, fmtPrice } from '../context/AppContext';

export default function Profile() {
  const { user, updateUser, addresses, addAddress, deleteAddress, notify } = useApp();
  const [form, setForm] = useState({ name: user.name, email: user.email, phone: user.phone });
  const [label, setLabel] = useState('');
  const [text, setText] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const add = () => {
    if (!label.trim() || !text.trim()) return notify('Атауы мен мекенжайды толтырыңыз');
    addAddress(label, text); setLabel(''); setText('');
  };

  return (
    <>
      <h1>Жеке профиль</h1>
      <div className="vip">🏅 {user.status} ({user.discount}% Жеңілдік)</div>
      <div className="stats">
        <div><strong>{fmtPrice(user.wallet)}</strong><span>Kitaphana Wallet бонусы</span></div>
        <div><strong>{user.promoCode}</strong><span>Жеке промокод</span></div>
      </div>
      <div className="form">
        <label>Аты-жөні<input value={form.name} onChange={set('name')} /></label>
        <label>Email<input type="email" value={form.email} onChange={set('email')} /></label>
        <label>Телефон<input value={form.phone} onChange={set('phone')} /></label>
        <button className="btn" onClick={() => updateUser(form)}>Сақтау</button>
      </div>

      <h2>Жеткізу мекенжайлары</h2>
      {addresses.map((a) => (
        <div className="order row" key={a.id}>
          <div><strong>{a.label}</strong><p className="muted">{a.text}</p></div>
          <button className="btn small danger" onClick={() => deleteAddress(a.id)}>Өшіру</button>
        </div>
      ))}
      <div className="form">
        <input placeholder="Атауы (Үй, Жұмыс)" value={label} onChange={(e) => setLabel(e.target.value)} />
        <input placeholder="Мекенжай" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn outline" onClick={add}>Мекенжай қосу</button>
      </div>
    </>
  );
}
