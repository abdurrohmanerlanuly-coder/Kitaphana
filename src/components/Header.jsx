import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const links = [
  ['/', 'Басты бет'], ['/list', 'Каталог'], ['/profile', 'Жеке профиль'], ['/favorites', 'Таңдаулылар'],
  ['/orders', 'Тапсырыстар'], ['/gift-cards', 'Сыйлық карталары'], ['/apply', 'Өтінім беру']
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { totalCount, theme, toggleTheme, setCartOpen } = useApp();
  return (
    <>
      <header className="header">
        <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Мәзір">☰</button>
        <Link to="/" className="logo">📚 Kitaphana</Link>
        <div className="header-right">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Тақырып">{theme === 'light' ? '🌙' : '☀️'}</button>
          <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label="Себет">🛒 <span className="badge">{totalCount}</span></button>
        </div>
      </header>
      {open && <div className="overlay" onClick={() => setOpen(false)} />}
      <aside className={open ? 'drawer open' : 'drawer'}>
        <h3>Мәзір</h3>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>{label}</NavLink>
        ))}
      </aside>
    </>
  );
}
