import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/Card';

export default function Home() {
  const { books } = useApp();
  const popular = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);
  return (
    <>
      <section className="hero">
        <video className="hero-video" src="/promo.mp4" autoPlay muted loop playsInline onError={(e) => (e.currentTarget.style.display = 'none')} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Білім мен әдебиет әлемі — бір жерде</h1>
          <p>Қазақ және әлем әдебиетін онлайн таңдап, қағаз, электронды немесе аудио форматта алыңыз.</p>
          <Link to="/list" className="btn">Каталогқа өту</Link>
        </div>
      </section>

      <section className="philosophy">
        <h2>Мәңгілік білім</h2>
        <p>Kitaphana — әрбір оқырманның қайталанбас ой-өрісін кеңейтіп, өмірінің ерекше сәттеріне жақсы кітап сыйлауды мақсат тұтатын онлайн кітапхана.</p>
      </section>

      <section>
        <h2>Танымал кітаптар</h2>
        <div className="grid">{popular.map((b) => <Card key={b.id} book={b} />)}</div>
      </section>
    </>
  );
}
