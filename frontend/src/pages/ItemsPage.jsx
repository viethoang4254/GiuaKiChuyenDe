import { useEffect, useState } from 'react';
import api from '../api';

function ItemsPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadItems() {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/data');
      setItems(response.data);
    } catch (_err) {
      setError('Khong the tai danh sach item.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      setError('Ten item khong duoc de trong.');
      return;
    }

    try {
      await api.post('/data', { name });
      setName('');
      await loadItems();
    } catch (_err) {
      setError('Khong the them item.');
    }
  }

  async function handleDelete(itemId) {
    setError('');
    setDeletingId(itemId);

    try {
      await api.delete(`/data/${itemId}`);
      await loadItems();
    } catch (_err) {
      setError('Khong the xoa item.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="card items-card">
      <h2 className="section-title">Danh sach item</h2>

      <form className="item-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Nhap ten item"
        />
        <button type="submit">Them item</button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="muted">Dang tai danh sach item...</p>
      ) : (
        <ul className="item-list">
          {items.map((item) => (
            <li key={item.id}>
              <div className="item-info">
                <span>{item.name}</span>
                <small>{new Date(item.createdAt).toLocaleString()}</small>
              </div>
              <button
                type="button"
                className="delete-btn"
                onClick={() => handleDelete(item.id)}
                disabled={deletingId === item.id}
              >
                {deletingId === item.id ? 'Dang xoa...' : 'Xoa'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ItemsPage;
