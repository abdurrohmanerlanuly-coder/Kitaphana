import { useState } from 'react';
import { useApp, fmtPrice, GIFT_WRAP_PRICE, DELIVERY_PRICE } from '../context/AppContext';

export default function Cart() {
  const { cartOpen, setCartOpen, cart, addToCart, decreaseQty, removeFromCart, subtotal, promo, applyPromo, createOrder, addresses, notify, books } = useApp();
  const [code, setCode] = useState('');
  const [gift, setGift] = useState(false);
  const [delivery, setDelivery] = useState('standard');
  const [payment, setPayment] = useState('kaspi');
  const [addr, setAddr] = useState('');
  if (!cartOpen) return null;

  const discount = Math.round((subtotal * promo.percent) / 100);
  const total = subtotal - discount + (gift ? GIFT_WRAP_PRICE : 0) + DELIVERY_PRICE[delivery];
  const payLabel = { kaspi: 'Kaspi Pay / Kaspi QR', card: 'Банк картасы (Visa/Mastercard)', cod: 'Тауарды алғанда төлеу' }[payment];

  const submit = () => {
    if (cart.length === 0) return notify('Себет бос');
    if (!addr.trim()) return notify('Жеткізу мекенжайын толтырыңыз');
    createOrder({ address: addr, delivery: delivery === 'express' ? 'Экспресс курьер' : 'Стандартты жеткізу', payment: payLabel, gift, total });
    setAddr(''); setGift(false); setCode('');
  };

  return (
    <>
      <div className="overlay" onClick={() => setCartOpen(false)} />
      <aside className="panel">
        <div className="row"><h2>Себет</h2><button className="icon-btn" onClick={() => setCartOpen(false)}>✕</button></div>
        {cart.length === 0 && <p className="muted">Себет бос. Каталогтан кітап таңдаңыз.</p>}

        {cart.map((x) => (
          <div className="cart-item" key={x.id + x.size}>
            <div>
              <strong>{x.title}</strong>
              <p className="muted">{x.size}</p>
              <div className="qty">
                <button onClick={() => decreaseQty(x.id, x.size)}>−</button>
                <span>{x.qty}</span>
                <button onClick={() => addToCart(books.find((b) => b.id === x.id) || x, x.size)}>+</button>
              </div>
            </div>
            <div className="cart-right">
              <strong>{fmtPrice(x.price * x.qty)}</strong>
              <button className="icon-btn" onClick={() => removeFromCart(x.id, x.size)}>🗑</button>
            </div>
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <div className="field-row">
              <input placeholder="Промокод (KITAP10 немесе READ)" value={code} onChange={(e) => setCode(e.target.value)} />
              <button className="btn small" onClick={() => applyPromo(code)}>Қолдану</button>
            </div>
            <label className="check"><input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} /> Брендті сыйлық қорабы (+{fmtPrice(GIFT_WRAP_PRICE)})</label>

            <h4>Жеткізу түрі</h4>
            <label className="check"><input type="radio" checked={delivery === 'standard'} onChange={() => setDelivery('standard')} /> Стандартты жеткізу (тегін)</label>
            <label className="check"><input type="radio" checked={delivery === 'express'} onChange={() => setDelivery('express')} /> Экспресс курьер (+{fmtPrice(DELIVERY_PRICE.express)})</label>

            <h4>Төлем әдісі</h4>
            <label className="check"><input type="radio" checked={payment === 'kaspi'} onChange={() => setPayment('kaspi')} /> Kaspi Pay / Kaspi QR</label>
            <label className="check"><input type="radio" checked={payment === 'card'} onChange={() => setPayment('card')} /> Банк картасы (Visa/Mastercard)</label>
            <label className="check"><input type="radio" checked={payment === 'cod'} onChange={() => setPayment('cod')} /> Тауарды алғанда төлеу</label>

            <h4>Мекенжай</h4>
            {addresses.length > 0 && (
              <select value="" onChange={(e) => setAddr(e.target.value)}>
                <option value="">Сақталған мекенжайды таңдау</option>
                {addresses.map((a) => <option key={a.id} value={a.text}>{a.label}: {a.text}</option>)}
              </select>
            )}
            <input placeholder="Жеткізу мекенжайы" value={addr} onChange={(e) => setAddr(e.target.value)} />

            <div className="totals">
              <div className="row"><span>Сомасы</span><span>{fmtPrice(subtotal)}</span></div>
              {discount > 0 && <div className="row"><span>Жеңілдік ({promo.percent}%)</span><span>−{fmtPrice(discount)}</span></div>}
              <div className="row total"><span>Барлығы</span><span>{fmtPrice(total)}</span></div>
            </div>
            <button className="btn full" onClick={submit}>Тапсырыс беру</button>
          </>
        )}
      </aside>
    </>
  );
}
