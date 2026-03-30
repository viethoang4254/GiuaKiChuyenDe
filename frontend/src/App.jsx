import { useEffect, useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import api from './api';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ItemsPage from './pages/ItemsPage';

function App() {
  const [health, setHealth] = useState('dang kiem tra...');

  const healthClass =
    health === 'ok' ? 'is-ok' : health === 'khong kha dung' ? 'is-down' : 'is-loading';

  useEffect(() => {
    async function checkHealth() {
      try {
        const response = await api.get('/health');
        setHealth(response.data.status || 'khong xac dinh');
      } catch (_err) {
        setHealth('khong kha dung');
      }
    }

    checkHealth();
  }, []);

  return (
    <div className="layout">
      <header className="site-header">
        <h1 className="site-title">Du an DevOps mini</h1>
        <p className="status-text">
          Trang thai backend: <strong className={`health-pill ${healthClass}`}>{health}</strong>
        </p>
        <nav className="main-nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            About
          </NavLink>
          <NavLink
            to="/items"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Item
          </NavLink>
        </nav>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/items" element={<ItemsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
