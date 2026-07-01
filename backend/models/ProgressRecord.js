const mongoose = require('mongoose');

const progressRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  weight: Number,
  bloodPressure: {
    systolic: Number,
    diastolic: Number
  },
  sugarLevel: Number,
  mood: {
    type: String,
    enum: ['Very Happy', 'Happy', 'Neutral', 'Sad', 'Very Sad'],
    default: 'Neutral'
  },
  energyLevel: {
    type: Number,
    min: 1,
    max: 10,
    default: 5
  },
  sleepHours: {
    type: Number,
    min: 0,
    max: 24,
    default: 8
  },
  yogaMinutes: {
    type: Number,
    default: 0
  },
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ProgressRecord', progressRecordSchema);
