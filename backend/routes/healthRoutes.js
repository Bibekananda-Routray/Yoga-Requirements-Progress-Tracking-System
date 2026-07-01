const express = require('express');
const {
  createHealthProfile,
  getHealthProfile,
  updateHealthProfile,
  addHealthCondition,
  getHealthConditions,
  deleteHealthCondition
} = require('../controllers/healthController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

router.post('/profile', isAuthenticated, createHealthProfile);
router.get('/profile', isAuthenticated, getHealthProfile);
router.put('/profile', isAuthenticated, updateHealthProfile);
router.post('/conditions', isAuthenticated, addHealthCondition);
router.get('/conditions', isAuthenticated, getHealthConditions);
router.delete('/conditions/:conditionId', isAuthenticated, deleteHealthCondition);

module.exports = router;
