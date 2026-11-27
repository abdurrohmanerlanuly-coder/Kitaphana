// Сурет болса — сурет, болмаса CSS градиентті мұқаба
export default function BookCover({ book }) {
  if (book.image) return <img className="cover cover-img" src={book.image} alt={book.title} />;
  const h = book.hue ?? 210;
  return (
    <div className="cover" style={{ background: `linear-gradient(145deg, hsl(${h} 55% 32%), hsl(${(h + 40) % 360} 60% 16%))` }}>
      <span className="cover-title">{book.title}</span>
      <span className="cover-author">{book.author}</span>
    </div>
  );
}
