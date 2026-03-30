import { useEffect, useState } from 'react';
import api from '../api';

function ItemsPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [savingId, setSavingId] = useState(null);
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
      setError('Không thể tải danh sách mục.');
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
      setError('Tên mục không được để trống.');
      return;
    }

    try {
      await api.post('/data', { name });
      setName('');
      await loadItems();
    } catch (_err) {
      setError('Không thể thêm mục.');
    }
  }

  async function handleDelete(itemId) {
    setError('');
    setDeletingId(itemId);

    try {
      await api.delete(`/data/${itemId}`);
      await loadItems();
    } catch (_err) {
      setError('Không thể xóa mục.');
    } finally {
      setDeletingId(null);
    }
  }

  function startEdit(item) {
    setError('');
    setEditingId(item.id);
    setEditingName(item.name);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingName('');
  }

  async function handleUpdate(itemId) {
    if (!editingName.trim()) {
      setError('Tên mục không được để trống khi chỉnh sửa.');
      return;
    }

    setError('');
    setSavingId(itemId);

    try {
      await api.put(`/data/${itemId}`, { name: editingName });
      cancelEdit();
      await loadItems();
    } catch (_err) {
      setError('Không thể cập nhật mục.');
    } finally {
      setSavingId(null);
    }
  }

  return (
    <section className="card items-card">
      <h2 className="section-title">Danh sách mục</h2>

      <form className="item-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Nhập tên mục"
        />
        <button type="submit">Thêm mục</button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="muted">Đang tải danh sách mục...</p>
      ) : (
        <ul className="item-list">
          {items.map((item) => (
            <li key={item.id}>
              <div className="item-info">
                {editingId === item.id ? (
                  <input
                    type="text"
                    className="edit-input"
                    value={editingName}
                    onChange={(event) => setEditingName(event.target.value)}
                  />
                ) : (
                  <span>{item.name}</span>
                )}
                <small>{new Date(item.createdAt).toLocaleString()}</small>
              </div>

              <div className="item-actions">
                {editingId === item.id ? (
                  <>
                    <button
                      type="button"
                      className="save-btn"
                      onClick={() => handleUpdate(item.id)}
                      disabled={savingId === item.id}
                    >
                      {savingId === item.id ? 'Đang lưu...' : 'Lưu'}
                    </button>
                    <button type="button" className="cancel-btn" onClick={cancelEdit}>
                      Hủy
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="edit-btn"
                      onClick={() => startEdit(item)}
                      disabled={deletingId === item.id}
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDelete(item.id)}
                      disabled={deletingId === item.id}
                    >
                      {deletingId === item.id ? 'Đang xóa...' : 'Xóa'}
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ItemsPage;
