import { useEffect, useState } from 'react';
import api from '../api';

function AboutPage() {
  const [about, setAbout] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchAbout() {
      try {
        const response = await api.get('/about');
        setAbout(response.data);
      } catch (_err) {
        setError('Không thể tải thông tin giới thiệu.');
      }
    }

    fetchAbout();
  }, []);

  if (error) {
    return (
      <section className="card">
        <p className="error">{error}</p>
      </section>
    );
  }

  if (!about) {
    return (
      <section className="card">
        <p className="muted">Đang tải dữ liệu giới thiệu...</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2 className="section-title">Thông tin sinh viên</h2>
      <p className="info-row">
        <strong>Họ tên:</strong> {about.name}
      </p>
      <p className="info-row">
        <strong>Mã số sinh viên:</strong> {about.studentId}
      </p>
      <p className="info-row">
        <strong>Lớp:</strong> {about.className}
      </p>
      <p className="info-row">
        <strong>Ứng dụng:</strong> {about.appName}
      </p>
    </section>
  );
}

export default AboutPage;
