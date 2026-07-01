const express = require('express');
const {
  createProgressRecord,
  getProgressRecords,
  getAnalytics,
  updateProgressRecord,
  deleteProgressRecord
} = require('../controllers/progressController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

router.post('/records', isAuthenticated, createProgressRecord);
router.get('/records', isAuthenticated, getProgressRecords);
router.get('/analytics', isAuthenticated, getAnalytics);
router.put('/records/:id', isAuthenticated, updateProgressRecord);
router.delete('/records/:id', isAuthenticated, deleteProgressRecord);

module.exports = router;
