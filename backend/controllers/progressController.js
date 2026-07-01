const ProgressRecord = require('../models/ProgressRecord');

exports.createProgressRecord = async (req, res) => {
  try {
    const { weight, bloodPressure, sugarLevel, mood, energyLevel, sleepHours, yogaMinutes, notes } = req.body;

    const record = await ProgressRecord.create({
      userId: req.userId,
      weight,
      bloodPressure,
      sugarLevel,
      mood,
      energyLevel,
      sleepHours,
      yogaMinutes,
      notes,
      date: new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Progress record created successfully',
      record
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProgressRecords = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const records = await ProgressRecord.find({
      userId: req.userId,
      date: { $gte: startDate }
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      records,
      days: parseInt(days)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const records = await ProgressRecord.find({ userId: req.userId }).sort({ date: 1 });

    if (records.length === 0) {
      return res.status(200).json({
        success: true,
        analytics: {
          weightTrend: [],
          bpTrend: [],
          sugarTrend: [],
          moodTrend: [],
          energyTrend: [],
          sleepTrend: []
        }
      });
    }

    const analytics = {
      weightTrend: records
        .filter(r => r.weight)
        .map(r => ({ date: r.date.toISOString().split('T')[0], value: r.weight })),
      bpTrend: records
        .filter(r => r.bloodPressure)
        .map(r => ({ date: r.date.toISOString().split('T')[0], systolic: r.bloodPressure.systolic, diastolic: r.bloodPressure.diastolic })),
      sugarTrend: records
        .filter(r => r.sugarLevel)
        .map(r => ({ date: r.date.toISOString().split('T')[0], value: r.sugarLevel })),
      moodTrend: records
        .filter(r => r.mood)
        .map(r => ({ date: r.date.toISOString().split('T')[0], mood: r.mood })),
      energyTrend: records
        .filter(r => r.energyLevel)
        .map(r => ({ date: r.date.toISOString().split('T')[0], value: r.energyLevel })),
      sleepTrend: records
        .filter(r => r.sleepHours)
        .map(r => ({ date: r.date.toISOString().split('T')[0], value: r.sleepHours }))
    };

    res.status(200).json({
      success: true,
      analytics
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProgressRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { weight, bloodPressure, sugarLevel, mood, energyLevel, sleepHours, yogaMinutes, notes } = req.body;

    const record = await ProgressRecord.findByIdAndUpdate(
      id,
      { weight, bloodPressure, sugarLevel, mood, energyLevel, sleepHours, yogaMinutes, notes },
      { new: true }
    );

    if (!record) {
      return res.status(404).json({ message: 'Progress record not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Progress record updated successfully',
      record
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProgressRecord = async (req, res) => {
  try {
    const { id } = req.params;

    const record = await ProgressRecord.findByIdAndDelete(id);

    if (!record) {
      return res.status(404).json({ message: 'Progress record not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Progress record deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
