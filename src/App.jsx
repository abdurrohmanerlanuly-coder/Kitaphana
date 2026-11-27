import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';
import AIChatbot from './components/AIChatbot';
import Home from './pages/Home';
import List from './pages/List';
import Details from './pages/Details';
import Favorites from './pages/Favorites';
import Orders from './pages/Orders';
import GiftCards from './pages/GiftCards';
import ApplyForm from './pages/ApplyForm';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

function MainLayout() {
  const { toast } = useApp();
  return (
    <>
      <Header />
      <main className="main"><Outlet /></main>
      <Footer />
      <Cart />
      <AIChatbot />
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/list" element={<List />} />
            <Route path="/book/:id" element={<Details />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/gift-cards" element={<GiftCards />} />
            <Route path="/apply" element={<ApplyForm />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
