import { useEffect, useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import api from './api';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ItemsPage from './pages/ItemsPage';

function App() {
  const [health, setHealth] = useState('loading');

  const healthClass =
    health === 'ok' ? 'is-ok' : health === 'down' ? 'is-down' : 'is-loading';

  const healthLabel =
    health === 'ok'
      ? 'Hoạt động'
      : health === 'down'
        ? 'Không khả dụng'
        : health === 'unknown'
          ? 'Không xác định'
          : 'Đang kiểm tra...';

  useEffect(() => {
    async function checkHealth() {
      try {
        const response = await api.get('/health');
        const status = String(response.data.status || '').toLowerCase();
        setHealth(status === 'ok' ? 'ok' : 'unknown');
      } catch (_err) {
        setHealth('down');
      }
    }

    checkHealth();
  }, []);

  return (
    <div className="layout">
      <header className="site-header">
        <h1 className="site-title">Dự án DevOps mini</h1>
        <p className="status-text">
          Trạng thái backend: <strong className={`health-pill ${healthClass}`}>{healthLabel}</strong>
        </p>
        <nav className="main-nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Trang chủ
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Giới thiệu
          </NavLink>
          <NavLink
            to="/items"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Danh sách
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
