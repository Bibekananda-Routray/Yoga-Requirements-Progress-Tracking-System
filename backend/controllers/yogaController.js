const YogaAsana = require('../models/YogaAsana');
const Pranayama = require('../models/Pranayama');
const HealthProfile = require('../models/HealthProfile');

// Recommendation engine
exports.getRecommendations = async (req, res) => {
  try {
    const profile = await HealthProfile.findOne({ userId: req.userId })
      .populate('healthConditions');

    if (!profile) {
      return res.status(404).json({ message: 'Health profile not found' });
    }

    const conditions = profile.healthConditions.map(c => c.condition);
    
    // Find yoga asanas suitable for user's conditions
    const asanas = await YogaAsana.find({
      suitableConditions: { $in: conditions }
    }).limit(10);

    // Find pranayama suitable for user's conditions
    const pranayamas = await Pranayama.find({
      suitableConditions: { $in: conditions }
    }).limit(5);

    // Filter based on blood pressure and sugar levels
    const recommendations = {
      asanas: asanas.filter(a => {
        const isHighBP = profile.bloodPressure.systolic > 140;
        if (isHighBP && a.avoidConditions.includes('High Blood Pressure')) {
          return false;
        }
        return true;
      }),
      pranayamas: pranayamas.filter(p => {
        const isHighBP = profile.bloodPressure.systolic > 140;
        if (isHighBP && p.avoidConditions.includes('High Blood Pressure')) {
          return false;
        }
        return true;
      })
    };

    res.status(200).json({
      success: true,
      recommendations,
      userProfile: {
        bmi: profile.bmi,
        age: profile.age,
        bloodPressure: profile.bloodPressure,
        sugarLevel: profile.sugarLevel
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Yoga Asana CRUD
exports.getAllAsanas = async (req, res) => {
  try {
    const { difficulty, search, limit = 12, page = 1 } = req.query;
    
    let query = {};
    if (difficulty) query.difficultyLevel = difficulty;
    if (search) query.name = { $regex: search, $options: 'i' };

    const asanas = await YogaAsana.find(query)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ difficultyLevel: 1 });

    const total = await YogaAsana.countDocuments(query);

    res.status(200).json({
      success: true,
      asanas,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAsanaById = async (req, res) => {
  try {
    const asana = await YogaAsana.findById(req.params.id);

    if (!asana) {
      return res.status(404).json({ message: 'Asana not found' });
    }

    res.status(200).json({
      success: true,
      asana
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createAsana = async (req, res) => {
  try {
    const asana = await YogaAsana.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Asana created successfully',
      asana
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateAsana = async (req, res) => {
  try {
    const asana = await YogaAsana.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!asana) {
      return res.status(404).json({ message: 'Asana not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Asana updated successfully',
      asana
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteAsana = async (req, res) => {
  try {
    const asana = await YogaAsana.findByIdAndDelete(req.params.id);

    if (!asana) {
      return res.status(404).json({ message: 'Asana not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Asana deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Pranayama CRUD
exports.getAllPranayama = async (req, res) => {
  try {
    const { difficulty, search, limit = 12, page = 1 } = req.query;
    
    let query = {};
    if (difficulty) query.difficultyLevel = difficulty;
    if (search) query.name = { $regex: search, $options: 'i' };

    const pranayamas = await Pranayama.find(query)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ difficultyLevel: 1 });

    const total = await Pranayama.countDocuments(query);

    res.status(200).json({
      success: true,
      pranayamas,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPranayamaById = async (req, res) => {
  try {
    const pranayama = await Pranayama.findById(req.params.id);

    if (!pranayama) {
      return res.status(404).json({ message: 'Pranayama not found' });
    }

    res.status(200).json({
      success: true,
      pranayama
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createPranayama = async (req, res) => {
  try {
    const pranayama = await Pranayama.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Pranayama created successfully',
      pranayama
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePranayama = async (req, res) => {
  try {
    const pranayama = await Pranayama.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!pranayama) {
      return res.status(404).json({ message: 'Pranayama not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Pranayama updated successfully',
      pranayama
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePranayama = async (req, res) => {
  try {
    const pranayama = await Pranayama.findByIdAndDelete(req.params.id);

    if (!pranayama) {
      return res.status(404).json({ message: 'Pranayama not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Pranayama deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
