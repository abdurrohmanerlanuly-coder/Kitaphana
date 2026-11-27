import { FORMATS } from '../data/books';

const info = [
  ['Қағаз (жұмсақ мұқаба)', 'Жеңіл, арзан', '3–5 күн', 'Күнделікті оқуға ыңғайлы'],
  ['Қатты мұқаба', 'Берік, сыйлыққа лайық', '3–5 күн', 'Кітапханаңызды жинақтауға'],
  ['Электронды (PDF/EPUB)', 'Бірден жүктеу', 'Лезде', 'Телефон мен планшетте оқуға'],
  ['Аудиокітап', 'Жолда тыңдау', 'Лезде', 'Көлікте немесе спортта']
];

export default function FormatGuideModal({ onClose }) {
  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="modal">
        <div className="row"><h2>Форматты қалай таңдауға болады?</h2><button className="icon-btn" onClick={onClose}>✕</button></div>
        <table className="spec wide">
          <thead><tr><th>Формат</th><th>Ерекшелігі</th><th>Жеткізу</th><th>Кімге ыңғайлы</th></tr></thead>
          <tbody>{info.filter((r) => FORMATS.includes(r[0])).map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
        </table>
        <h4>Кеңестер</h4>
        <ul>
          <li>Көп оқитын болсаңыз, электронды форматты таңдаңыз — ол ең тез әрі қолжетімді.</li>
          <li>Кітапты сыйлыққа алсаңыз, қатты мұқабаны және брендті қорапты қосыңыз.</li>
          <li>Бір кітапты әртүрлі форматта алуға болады: әр формат себетте бөлек жазылады.</li>
        </ul>
      </div>
    </>
  );
}
