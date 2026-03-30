const mysql = require('mysql2/promise');

let pool;

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function initDatabase() {
  const maxRetries = Number(process.env.DB_MAX_RETRIES || 15);
  const retryDelayMs = Number(process.env.DB_RETRY_DELAY_MS || 2000);

  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    try {
      pool = mysql.createPool({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        waitForConnections: true,
        connectionLimit: 10,
      });

      await pool.query('SELECT 1');
      break;
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      console.warn(
        `Database connection attempt ${attempt}/${maxRetries} failed. Retrying in ${retryDelayMs}ms...`
      );
      await sleep(retryDelayMs);
    }
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  return pool;
}

function getPool() {
  if (!pool) {
    throw new Error('Database pool not initialized. Call initDatabase() first.');
  }
  return pool;
}

module.exports = {
  initDatabase,
  getPool,
};
