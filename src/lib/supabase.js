// Supabase-пен REST арқылы жұмыс (қосымша пакет қажет емес).
const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabaseEnabled = Boolean(URL && KEY);

const auth = (extra = {}) => ({ apikey: KEY, Authorization: `Bearer ${KEY}`, ...extra });

const fromRow = (r) => ({
  id: r.id, title: r.title, author: r.author, category: r.category, price: r.price, year: r.year,
  pages: r.pages, publisher: r.publisher, lang: r.lang, desc: r.description, hue: r.hue,
  image: r.image_url, rating: r.rating
});
const toRow = (b) => ({
  title: b.title, author: b.author, category: b.category, price: b.price, year: b.year, pages: b.pages,
  publisher: b.publisher, lang: b.lang, description: b.desc, hue: b.hue, image_url: b.image || null, rating: b.rating || 5
});

export async function fetchBooks() {
  const res = await fetch(`${URL}/rest/v1/books?select=*&order=id.desc`, { headers: auth() });
  if (!res.ok) throw new Error('Supabase: кітаптарды жүктеу қатесі');
  return (await res.json()).map(fromRow);
}

export async function insertBook(book) {
  const res = await fetch(`${URL}/rest/v1/books`, {
    method: 'POST',
    headers: auth({ 'Content-Type': 'application/json', Prefer: 'return=representation' }),
    body: JSON.stringify(toRow(book))
  });
  if (!res.ok) throw new Error('Supabase: кітап қосу қатесі');
  return fromRow((await res.json())[0]);
}

export async function removeBook(id) {
  const res = await fetch(`${URL}/rest/v1/books?id=eq.${id}`, { method: 'DELETE', headers: auth() });
  if (!res.ok) throw new Error('Supabase: өшіру қатесі');
}

// Суретті Storage ("covers" bucket) қоймасына жүктеу, public URL қайтарады
export async function uploadCover(blob, name) {
  const res = await fetch(`${URL}/storage/v1/object/covers/${name}`, {
    method: 'POST',
    headers: auth({ 'Content-Type': blob.type, 'x-upsert': 'true' }),
    body: blob
  });
  if (!res.ok) throw new Error('Supabase Storage: сурет жүктеу қатесі');
  return `${URL}/storage/v1/object/public/covers/${name}`;
}
