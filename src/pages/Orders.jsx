import { useApp, fmtPrice } from '../context/AppContext';

export default function Orders() {
  const { orders } = useApp();
  return (
    <>
      <h1>Тапсырыстар тарихы</h1>
      {orders.length === 0 && <p className="muted">Әзірге тапсырыс жоқ.</p>}
      {orders.map((o) => (
        <div className="order" key={o.id}>
          <div className="row"><h3>Тапсырыс #{o.id}</h3><span className="tag">{o.status}</span></div>
          <p className="muted">{o.date}</p>
          <ul>{o.items.map((x) => <li key={x.id + x.size}>{x.title} — {x.size}, {x.qty} дана</li>)}</ul>
          <p>Мекенжай: {o.address}</p>
          <p>Жеткізу: {o.delivery} · Төлем: {o.payment}{o.gift ? ' · Сыйлық қорабымен' : ''}</p>
          <p className="total-line">Жалпы сома: {fmtPrice(o.total)}</p>
        </div>
      ))}
    </>
  );
}
