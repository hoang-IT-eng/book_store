import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Menu from './components/Menu';
import { LeftSidebar, RightSidebar } from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import ChatSupport from './components/ChatSupport';
import AuthModal from './components/AuthModal';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [showAuth, setShowAuth] = useState(false);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <div id="container">
      <Header />
      <Menu user={user} onLoginClick={() => setShowAuth(true)} onLogout={handleLogout} />
      <div id="main">
        <LeftSidebar />
        <ProductGrid />
        <RightSidebar />
      </div>
      <Footer />
      <ChatSupport />
      {showAuth && (
        <AuthModal onClose={() => setShowAuth(false)} onLogin={handleLogin} />
      )}
    </div>
  );
}
