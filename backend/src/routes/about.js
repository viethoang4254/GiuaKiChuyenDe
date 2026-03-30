const express = require('express');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    name: process.env.STUDENT_NAME || 'Your Name',
    studentId: process.env.STUDENT_ID || 'Your Student ID',
    className: process.env.STUDENT_CLASS || 'Your Class',
    appName: process.env.APP_NAME || 'DevOps Mini Project',
  });
});

module.exports = router;
