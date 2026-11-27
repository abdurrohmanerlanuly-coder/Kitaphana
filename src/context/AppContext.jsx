import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { seedBooks } from '../data/books';
import { supabaseEnabled, fetchBooks, insertBook, removeBook } from '../lib/supabase';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export const PROMOS = { KITAP10: 10, READ: 10 }; // промокод -> жеңілдік %
export const GIFT_WRAP_PRICE = 2000;
export const DELIVERY_PRICE = { standard: 0, express: 2500 };
export const fmtPrice = (n) => n.toLocaleString('ru-RU') + ' ₸';

// Күйді LocalStorage-пен синхрондайтын hook
function usePersisted(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* жад толған болса елемейміз */
    }
  }, [key, value]);
  return [value, setValue];
}

export function AppProvider({ children }) {
  const [books, setBooks] = usePersisted('kt_books', seedBooks);
  const [cart, setCart] = usePersisted('kt_cart', []);
  const [favorites, setFavorites] = usePersisted('kt_favorites', []);
  const [orders, setOrders] = usePersisted('kt_orders', []);
  const [reviews, setReviews] = usePersisted('kt_reviews', {});
  const [addresses, setAddresses] = usePersisted('kt_addresses', [{ id: 1, label: 'Үй', text: 'Алматы қ., Абай даңғылы 10' }]);
  const [giftCards, setGiftCards] = usePersisted('kt_giftcards', []);
  const [requests, setRequests] = usePersisted('kt_requests', []);
  const [theme, setTheme] = usePersisted('kt_theme', 'light');
  const [user, setUser] = usePersisted('kt_user', {
    name: 'Оқырман', email: 'reader@example.com', phone: '+7 700 000 00 00',
    wallet: 15000, promoCode: 'KITAP2026', status: 'VIP Gold Member', discount: 10
  });
  const [promo, setPromo] = useState({ code: '', percent: 0 });
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Supabase қосылған болса, кітаптарды бұлттан жүктейміз
  useEffect(() => {
    if (!supabaseEnabled) return;
    fetchBooks().then((rows) => rows.length && setBooks(rows)).catch(() => {});
  }, [setBooks]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  }, []);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  const toggleFavorite = (id) => setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  // ---- Себет ----
  const addToCart = (book, size) => {
    const format = size || 'Қағаз (жұмсақ мұқаба)';
    setCart((c) => {
      const found = c.find((x) => x.id === book.id && x.size === format);
      if (found) return c.map((x) => (x === found ? { ...x, qty: x.qty + 1 } : x));
      return [...c, { id: book.id, title: book.title, author: book.author, price: book.price, hue: book.hue, image: book.image, size: format, qty: 1 }];
    });
    notify('Себетке қосылды');
  };
  const decreaseQty = (id, size) =>
    setCart((c) => c.map((x) => (x.id === id && x.size === size ? { ...x, qty: x.qty - 1 } : x)).filter((x) => x.qty > 0));
  const removeFromCart = (id, size) => setCart((c) => c.filter((x) => !(x.id === id && x.size === size)));

  const totalCount = cart.reduce((s, x) => s + x.qty, 0);
  const subtotal = cart.reduce((s, x) => s + x.qty * x.price, 0);

  const applyPromo = (code) => {
    const c = code.trim().toUpperCase();
    if (PROMOS[c]) {
      setPromo({ code: c, percent: PROMOS[c] });
      notify(`Промокод қолданылды: -${PROMOS[c]}%`);
      return true;
    }
    notify('Промокод дұрыс емес');
    return false;
  };

  // ---- Тапсырыс ----
  const createOrder = ({ address, delivery, payment, gift, total }) => {
    const order = {
      id: 1001 + orders.length,
      date: new Date().toLocaleDateString('kk-KZ'),
      status: 'Өңделуде',
      items: cart, address, delivery, payment, gift, total
    };
    setOrders((o) => [order, ...o]);
    setCart([]);
    setPromo({ code: '', percent: 0 });
    setCartOpen(false);
    notify(`Тапсырыс #${order.id} рәсімделді!`);
  };

  // ---- Пікірлер ----
  const addReview = (bookId, review) =>
    setReviews((r) => ({ ...r, [bookId]: [{ ...review, date: new Date().toLocaleDateString('kk-KZ') }, ...(r[bookId] || [])] }));

  // ---- Профиль, мекенжайлар ----
  const updateUser = (data) => { setUser((u) => ({ ...u, ...data })); notify('Профиль сақталды'); };
  const addAddress = (label, text) => setAddresses((a) => [...a, { id: Date.now(), label, text }]);
  const deleteAddress = (id) => setAddresses((a) => a.filter((x) => x.id !== id));

  // ---- Сыйлық карталары ----
  const buyGiftCard = ({ amount, to, message }) => {
    const code = 'GC-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    setGiftCards((g) => [{ code, amount, to, message, used: false, date: new Date().toLocaleDateString('kk-KZ') }, ...g]);
    notify('Сыйлық картасы жасалды');
  };
  const redeemGiftCard = (code) => {
    const card = giftCards.find((g) => g.code === code.trim().toUpperCase() && !g.used);
    if (!card) return notify('Карта табылмады немесе қолданылған');
    setGiftCards((g) => g.map((x) => (x.code === card.code ? { ...x, used: true } : x)));
    setUser((u) => ({ ...u, wallet: u.wallet + card.amount }));
    notify(`Әмиянға ${fmtPrice(card.amount)} қосылды`);
  };

  // ---- Өтінімдер (қажетті кітапты сұрау) ----
  const addRequest = (r) => {
    setRequests((x) => [{ ...r, id: Date.now(), date: new Date().toLocaleDateString('kk-KZ'), status: 'Қаралуда' }, ...x]);
    notify('Өтінім жіберілді');
  };

  // ---- Әкімші: кітап қосу/өшіру (Supabase немесе LocalStorage) ----
  const addBook = async (book) => {
    const base = { ...book, rating: 5 };
    if (supabaseEnabled) {
      const saved = await insertBook(base);
      setBooks((b) => [saved, ...b]);
    } else {
      setBooks((b) => [{ ...base, id: Date.now() }, ...b]);
    }
    notify('Кітап қосылды');
  };
  const deleteBook = async (id) => {
    if (supabaseEnabled) await removeBook(id);
    setBooks((b) => b.filter((x) => x.id !== id));
    setFavorites((f) => f.filter((x) => x !== id));
    notify('Кітап өшірілді');
  };

  const value = useMemo(
    () => ({
      books, cart, favorites, orders, reviews, addresses, giftCards, requests, theme, user, promo, cartOpen, toast,
      totalCount, subtotal, setCartOpen, toggleTheme, toggleFavorite, addToCart, decreaseQty, removeFromCart,
      applyPromo, createOrder, addReview, updateUser, addAddress, deleteAddress, buyGiftCard, redeemGiftCard,
      addRequest, addBook, deleteBook, notify
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [books, cart, favorites, orders, reviews, addresses, giftCards, requests, theme, user, promo, cartOpen, toast]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
