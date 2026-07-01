const HealthProfile = require('../models/HealthProfile');
const HealthCondition = require('../models/HealthCondition');

exports.createHealthProfile = async (req, res) => {
  try {
    const { age, gender, height, weight, bloodPressure, sugarLevel } = req.body;

    let profile = await HealthProfile.findOne({ userId: req.userId });
    
    if (profile) {
      return res.status(400).json({ message: 'Health profile already exists. Use update instead.' });
    }

    profile = await HealthProfile.create({
      userId: req.userId,
      age,
      gender,
      height,
      weight,
      bloodPressure: bloodPressure || { systolic: 120, diastolic: 80 },
      sugarLevel: sugarLevel || 100
    });

    res.status(201).json({
      success: true,
      message: 'Health profile created successfully',
      profile
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getHealthProfile = async (req, res) => {
  try {
    const profile = await HealthProfile.findOne({ userId: req.userId })
      .populate('healthConditions');

    if (!profile) {
      return res.status(404).json({ message: 'Health profile not found' });
    }

    res.status(200).json({
      success: true,
      profile
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateHealthProfile = async (req, res) => {
  try {
    const { age, gender, height, weight, bloodPressure, sugarLevel } = req.body;

    const profile = await HealthProfile.findOneAndUpdate(
      { userId: req.userId },
      {
        age,
        gender,
        height,
        weight,
        bloodPressure,
        sugarLevel,
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    );

    if (!profile) {
      return res.status(404).json({ message: 'Health profile not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Health profile updated successfully',
      profile
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addHealthCondition = async (req, res) => {
  try {
    const { category, condition, severity, notes } = req.body;

    const healthCondition = await HealthCondition.create({
      userId: req.userId,
      category,
      condition,
      severity: severity || 'Mild',
      notes
    });

    const profile = await HealthProfile.findOne({ userId: req.userId });
    profile.healthConditions.push(healthCondition._id);
    await profile.save();

    res.status(201).json({
      success: true,
      message: 'Health condition added successfully',
      healthCondition
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getHealthConditions = async (req, res) => {
  try {
    const conditions = await HealthCondition.find({ userId: req.userId });

    res.status(200).json({
      success: true,
      conditions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteHealthCondition = async (req, res) => {
  try {
    const { conditionId } = req.params;

    const condition = await HealthCondition.findByIdAndDelete(conditionId);

    if (!condition) {
      return res.status(404).json({ message: 'Condition not found' });
    }

    await HealthProfile.findOneAndUpdate(
      { userId: req.userId },
      { $pull: { healthConditions: conditionId } }
    );

    res.status(200).json({
      success: true,
      message: 'Health condition deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
