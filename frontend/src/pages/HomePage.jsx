import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="card">
      <h2 className="section-title">Trang chủ</h2>
      <p className="lead-text">
        Đây là dự án DevOps full-stack mini sử dụng React, Express, MySQL và Docker.
      </p>
      <div className="quick-links">
        <Link to="/about">Xem thông tin sinh viên</Link>
        <Link to="/items">Quản lý danh sách mục</Link>
      </div>
    </section>
  );
}

export default HomePage;
