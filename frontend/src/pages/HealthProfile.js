import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { healthAPI } from '../utils/api';

const HealthProfile = () => {
  const { token, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const isOnboarding = searchParams.get('onboarding') === 'true';

  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    height: '',
    weight: '',
    bloodPressure: { systolic: 120, diastolic: 80 },
    sugarLevel: 100
  });
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [conditions, setConditions] = useState([]);
  const [newCondition, setNewCondition] = useState({
    category: '',
    condition: '',
    severity: 'Mild'
  });

  const healthConditionOptions = {
    'Joint Problems': ['Knee Pain', 'Arthritis', 'Back Pain', 'Neck Pain', 'Frozen Shoulder'],
    'Mental Health': ['Anxiety', 'Stress', 'Depression', 'Insomnia'],
    'Muscular Problems': ['Muscle Weakness', 'Stiffness', 'Mobility Issues'],
    'Lifestyle Problems': ['Obesity', 'Diabetes', 'Hypertension'],
    'Digestive Problems': ['Acidity', 'Constipation'],
    'Respiratory Problems': ['Asthma', 'Breathing Difficulty']
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await healthAPI.getProfile(token);
        // Sometimes backend returns healthProfile instead of profile, check both
        const profileData = response.data.profile || response.data.healthProfile;
        if (profileData) {
          setProfile(profileData);
          setFormData(profileData);
        } else if (isOnboarding) {
          setEditing(true);
        }
        const condResponse = await healthAPI.getConditions(token);
        setConditions(condResponse.data.conditions);
      } catch (error) {
        console.error('Error fetching health profile:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchProfile();
  }, [token, isOnboarding]);

  const getBPStatus = (systolic, diastolic) => {
    if (!systolic || !diastolic) return 'N/A';
    if (systolic < 90 || diastolic < 60) return 'Low BP';
    if (systolic >= 120 || diastolic >= 80) return 'High/Elevated BP';
    return 'Normal';
  };

  const isDiabetic = conditions.some(c => c.condition === 'Diabetes');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('systolic') || name.includes('diastolic')) {
      const key = name.includes('systolic') ? 'systolic' : 'diastolic';
      setFormData(prev => ({
        ...prev,
        bloodPressure: { ...prev.bloodPressure, [key]: parseInt(value) }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSaveProfile = async () => {
    try {
      if (profile) {
        await healthAPI.updateProfile(formData, token);
      } else {
        await healthAPI.createProfile(formData, token);
      }
      setProfile(formData);
      setEditing(false);
      if (isOnboarding) {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error saving health profile:', error);
    }
  };

  const handleAddCondition = async () => {
    if (newCondition.category && newCondition.condition) {
      try {
        const response = await healthAPI.addCondition(newCondition, token);
        setConditions([...conditions, response.data.healthCondition]);
        setNewCondition({ category: '', condition: '', severity: 'Mild' });
      } catch (error) {
        console.error('Error adding condition:', error);
      }
    }
  };

  const handleDeleteCondition = async (id) => {
    try {
      await healthAPI.deleteHealthCondition(id, token);
      setConditions(conditions.filter(c => c._id !== id));
    } catch (error) {
      console.error('Error deleting condition:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-lime-50 dark:from-gray-900 dark:to-gray-800 p-4 sm:p-8">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {isOnboarding && !profile && (
          <div className="bg-teal-100 border-l-4 border-teal-500 text-teal-700 p-4 mb-6 rounded shadow-sm">
            <p className="font-bold">Welcome!</p>
            <p>Please complete your health profile below to get personalized recommendations and finish setup.</p>
          </div>
        )}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Health Profile</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">Name: <span className="font-semibold text-teal-600 dark:text-teal-400">{user?.name}</span></p>
          </div>
          
          {/* Quick Status Cards */}
          <div className="flex gap-4 mt-4 md:mt-0">
            <div className={`px-4 py-2 rounded-lg shadow-sm border ${isDiabetic ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'}`}>
              <span className="text-sm font-medium block">Diabetic Status</span>
              <span className="font-bold">{isDiabetic ? 'Yes' : 'No'}</span>
            </div>
            <div className={`px-4 py-2 rounded-lg shadow-sm border ${getBPStatus(formData.bloodPressure.systolic, formData.bloodPressure.diastolic) === 'Normal' ? 'bg-green-50 border-green-200 text-green-700' : getBPStatus(formData.bloodPressure.systolic, formData.bloodPressure.diastolic) === 'N/A' ? 'bg-gray-50 border-gray-200 text-gray-700' : 'bg-yellow-50 border-yellow-200 text-yellow-700'}`}>
              <span className="text-sm font-medium block">Blood Pressure</span>
              <span className="font-bold">{getBPStatus(formData.bloodPressure.systolic, formData.bloodPressure.diastolic)}</span>
            </div>
          </div>
        </div>

        {/* Health Metrics */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Health Metrics</h2>
            <button
              onClick={() => setEditing(!editing)}
              className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition"
            >
              {editing ? 'Cancel' : 'Edit'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: 'Age', name: 'age', type: 'number', min: 1, max: 120 },
              { label: 'Gender', name: 'gender', type: 'select', options: ['Male', 'Female', 'Other'] },
              { label: 'Height (cm)', name: 'height', type: 'number' },
              { label: 'Weight (kg)', name: 'weight', type: 'number' },
              { label: 'Systolic BP', name: 'systolic', type: 'number' },
              { label: 'Diastolic BP', name: 'diastolic', type: 'number' }
            ].map((field, idx) => (
              <div key={idx}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {field.label}
                </label>
                {field.type === 'select' ? (
                  <select
                    name={field.name}
                    value={formData.gender}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg disabled:opacity-50"
                  >
                    <option value="">Select Gender</option>
                    {field.options.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    name={field.name}
                    value={field.name.includes('systolic') ? formData.bloodPressure.systolic :
                           field.name.includes('diastolic') ? formData.bloodPressure.diastolic :
                           formData[field.name]}
                    onChange={handleInputChange}
                    disabled={!editing}
                    min={field.min}
                    max={field.max}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg disabled:opacity-50"
                  />
                )}
              </div>
            ))}
          </div>

          {editing && (
            <button
              onClick={handleSaveProfile}
              className="mt-6 w-full py-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold rounded-lg hover:shadow-lg transition"
            >
              Save Profile
            </button>
          )}
        </motion.div>

        {/* Health Conditions */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Health Conditions</h2>

          <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={newCondition.category}
                  onChange={(e) => {
                    setNewCondition({ ...newCondition, category: e.target.value, condition: '' });
                  }}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-600 dark:text-white rounded-lg"
                >
                  <option value="">Select Category</option>
                  {Object.keys(healthConditionOptions).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Condition
                </label>
                <select
                  value={newCondition.condition}
                  onChange={(e) => setNewCondition({ ...newCondition, condition: e.target.value })}
                  disabled={!newCondition.category}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-600 dark:text-white rounded-lg disabled:opacity-50"
                >
                  <option value="">Select Condition</option>
                  {newCondition.category && healthConditionOptions[newCondition.category].map(cond => (
                    <option key={cond} value={cond}>{cond}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Severity
                </label>
                <select
                  value={newCondition.severity}
                  onChange={(e) => setNewCondition({ ...newCondition, severity: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-600 dark:text-white rounded-lg"
                >
                  <option value="Mild">Mild</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Severe">Severe</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleAddCondition}
              className="mt-4 w-full py-2 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition"
            >
              Add Condition
            </button>
          </div>

          <div className="space-y-2">
            {conditions.map((condition, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{condition.condition}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{condition.category} • Severity: {condition.severity}</p>
                </div>
                <button
                  onClick={() => handleDeleteCondition(condition._id)}
                  className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded hover:bg-red-200 dark:hover:bg-red-800 transition"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HealthProfile;
