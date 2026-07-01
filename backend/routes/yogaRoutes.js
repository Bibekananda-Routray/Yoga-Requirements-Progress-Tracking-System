const express = require('express');
const {
  getRecommendations,
  getAllAsanas,
  getAsanaById,
  createAsana,
  updateAsana,
  deleteAsana,
  getAllPranayama,
  getPranayamaById,
  createPranayama,
  updatePranayama,
  deletePranayama
} = require('../controllers/yogaController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Recommendations
router.get('/recommendations', isAuthenticated, getRecommendations);

// Asanas
router.get('/asanas', getAllAsanas);
router.get('/asanas/:id', getAsanaById);
router.post('/asanas', isAuthenticated, isAdmin, createAsana);
router.put('/asanas/:id', isAuthenticated, isAdmin, updateAsana);
router.delete('/asanas/:id', isAuthenticated, isAdmin, deleteAsana);

// Pranayama
router.get('/pranayama', getAllPranayama);
router.get('/pranayama/:id', getPranayamaById);
router.post('/pranayama', isAuthenticated, isAdmin, createPranayama);
router.put('/pranayama/:id', isAuthenticated, isAdmin, updatePranayama);
router.delete('/pranayama/:id', isAuthenticated, isAdmin, deletePranayama);

module.exports = router;
