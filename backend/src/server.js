const path = require('path');
const dotenv = require('dotenv');

dotenv.config();
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const express = require('express');
const cors = require('cors');
const { initDatabase } = require('./config/db');

const healthRoute = require('./routes/health');
const aboutRoute = require('./routes/about');
const dataRoute = require('./routes/data');

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

app.use('/health', healthRoute);
app.use('/about', aboutRoute);
app.use('/data', dataRoute);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

async function startServer() {
  try {
    await initDatabase();
    app.listen(port, () => {
      console.log(`${process.env.APP_NAME || 'Backend'} is running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
