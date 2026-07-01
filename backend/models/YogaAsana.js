const mongoose = require('mongoose');

const yogaAsanaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide asana name'],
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
    default: 5,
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
    default: 'https://via.placeholder.com/400x300?text=Yoga+Asana'
  },
  videoUrl: {
    type: String,
    default: 'https://www.youtube.com/embed/jNQXAC9IVRw'
  },
  // Best time or context to practice this asana
  whenToDo: {
    type: String,
    default: 'Anytime; preferably in the morning or as advised by a teacher.'
  },
  // Friendly duration text (e.g. "Hold for 30 seconds x 3 reps")
  recommendedDuration: {
    type: String,
    default: function() { return `${this.duration} minutes`; }
  },
  targetAreas: [{
    type: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('YogaAsana', yogaAsanaSchema);
