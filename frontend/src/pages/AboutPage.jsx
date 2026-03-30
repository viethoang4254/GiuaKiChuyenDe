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
        setError('Khong the tai thong tin gioi thieu.');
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
        <p className="muted">Dang tai du lieu gioi thieu...</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2 className="section-title">Thong tin sinh vien</h2>
      <p className="info-row">
        <strong>Ho ten:</strong> {about.name}
      </p>
      <p className="info-row">
        <strong>Ma so sinh vien:</strong> {about.studentId}
      </p>
      <p className="info-row">
        <strong>Lop:</strong> {about.className}
      </p>
      <p className="info-row">
        <strong>Ung dung:</strong> {about.appName}
      </p>
    </section>
  );
}

export default AboutPage;
