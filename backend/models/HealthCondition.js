const mongoose = require('mongoose');

const healthConditionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: [
      'Joint Problems',
      'Mental Health',
      'Muscular Problems',
      'Lifestyle Problems',
      'Digestive Problems',
      'Respiratory Problems'
    ],
    required: true
  },
  condition: {
    type: String,
    required: true
  },
  severity: {
    type: String,
    enum: ['Mild', 'Moderate', 'Severe'],
    default: 'Mild'
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('HealthCondition', healthConditionSchema);
