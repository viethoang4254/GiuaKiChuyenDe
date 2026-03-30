const express = require('express');
const { getPool } = require('../config/db');

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query(
      'SELECT id, name, created_at AS createdAt FROM items ORDER BY id DESC'
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name || typeof name !== 'string') {
      return res.status(400).json({ message: 'Field "name" is required.' });
    }

    const normalizedName = name.trim();

    if (!normalizedName) {
      return res.status(400).json({ message: 'Field "name" cannot be empty.' });
    }

    if (normalizedName.length > 255) {
      return res.status(400).json({ message: 'Field "name" must be 255 characters or fewer.' });
    }

    const pool = getPool();
    const [result] = await pool.query('INSERT INTO items (name) VALUES (?)', [normalizedName]);
    const [rows] = await pool.query(
      'SELECT id, name, created_at AS createdAt FROM items WHERE id = ?',
      [result.insertId]
    );

    return res.status(201).json(rows[0]);
  } catch (error) {
    return next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { name } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid item id.' });
    }

    if (!name || typeof name !== 'string') {
      return res.status(400).json({ message: 'Field "name" is required.' });
    }

    const normalizedName = name.trim();

    if (!normalizedName) {
      return res.status(400).json({ message: 'Field "name" cannot be empty.' });
    }

    if (normalizedName.length > 255) {
      return res.status(400).json({ message: 'Field "name" must be 255 characters or fewer.' });
    }

    const pool = getPool();
    const [result] = await pool.query('UPDATE items SET name = ? WHERE id = ?', [normalizedName, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Item not found.' });
    }

    const [rows] = await pool.query(
      'SELECT id, name, created_at AS createdAt FROM items WHERE id = ?',
      [id]
    );

    return res.status(200).json(rows[0]);
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid item id.' });
    }

    const pool = getPool();
    const [result] = await pool.query('DELETE FROM items WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Item not found.' });
    }

    return res.status(200).json({ message: 'Item deleted successfully.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
