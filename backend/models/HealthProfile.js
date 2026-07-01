const mongoose = require('mongoose');

const healthProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  age: {
    type: Number,
    required: [true, 'Please provide your age'],
    min: [1, 'Age must be at least 1'],
    max: [120, 'Age cannot exceed 120']
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },
  height: {
    type: Number,
    required: [true, 'Please provide height in cm'],
    min: [1, 'Height must be valid']
  },
  weight: {
    type: Number,
    required: [true, 'Please provide weight in kg'],
    min: [1, 'Weight must be valid']
  },
  bloodPressure: {
    systolic: { type: Number, default: 120 },
    diastolic: { type: Number, default: 80 }
  },
  sugarLevel: {
    type: Number,
    default: 100
  },
  bmi: {
    type: Number,
    default: 0
  },
  healthConditions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'HealthCondition'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-calculate BMI
healthProfileSchema.pre('save', function(next) {
  if (this.height && this.weight) {
    const heightInM = this.height / 100;
    this.bmi = Math.round((this.weight / (heightInM * heightInM)) * 10) / 10;
  }
  next();
});

module.exports = mongoose.model('HealthProfile', healthProfileSchema);
