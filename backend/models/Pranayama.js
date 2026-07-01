const mongoose = require('mongoose');

const pranayamaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide pranayama name'],
    unique: true,
    trim: true
  },
  sanskritName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  steps: [{
    type: String
  }],
  // Textual procedure/instructions (generated from `steps` if omitted)
  procedure: {
    type: String,
    default: ''
  },
  duration: {
    type: Number,
    default: 10,
    required: true
  },
  benefits: [{
    type: String
  }],
  contraindications: [{
    type: String
  }],
  suitableConditions: [{
    type: String
  }],
  avoidConditions: [{
    type: String
  }],
  difficultyLevel: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  imageUrl: {
    type: String,
    default: 'https://via.placeholder.com/400x300?text=Pranayama'
  },
  videoUrl: {
    type: String,
    default: 'https://www.youtube.com/embed/jNQXAC9IVRw'
  },
  breathingPattern: {
    type: String,
    default: 'Normal'
  },
  // Best time or context to practice this pranayama
  whenToDo: {
    type: String,
    default: 'Preferably seated in the morning or evening in a calm environment.'
  },
  // Friendly duration text (e.g. "3 rounds of 5 minutes")
  recommendedDuration: {
    type: String,
    default: function() { return `${this.duration} minutes`; }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Pranayama', pranayamaSchema);
