import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="card">
      <h2 className="section-title">Trang chu</h2>
      <p className="lead-text">
        Day la du an DevOps full-stack mini su dung React, Express, MySQL va Docker.
      </p>
      <div className="quick-links">
        <Link to="/about">Xem thong tin sinh vien</Link>
        <Link to="/items">Quan ly danh sach item</Link>
      </div>
    </section>
  );
}

export default HomePage;
