import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAuth } from '../hooks/useAuth';
import { progressAPI } from '../utils/api';

const ProgressTracker = () => {
  const { token } = useAuth();
  const [records, setRecords] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    weight: '',
    bloodPressure: { systolic: 120, diastolic: 80 },
    sugarLevel: '',
    mood: 'Neutral',
    energyLevel: 5,
    sleepHours: 8,
    yogaMinutes: 0,
    notes: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rec, ana] = await Promise.all([
          progressAPI.getRecords(token, 30),
          progressAPI.getAnalytics(token)
        ]);
        setRecords(rec.data.records);
        setAnalytics(ana.data.analytics);
      } catch (error) {
        console.error('Error fetching progress data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchData();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await progressAPI.createRecord(formData, token);
      // Reset form
      setFormData({
        weight: '',
        bloodPressure: { systolic: 120, diastolic: 80 },
        sugarLevel: '',
        mood: 'Neutral',
        energyLevel: 5,
        sleepHours: 8,
        yogaMinutes: 0,
        notes: ''
      });
      // Refetch data
      const [rec, ana] = await Promise.all([
        progressAPI.getRecords(token, 30),
        progressAPI.getAnalytics(token)
      ]);
      setRecords(rec.data.records);
      setAnalytics(ana.data.analytics);
    } catch (error) {
      console.error('Error creating record:', error);
    }
  };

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
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Progress Tracker</h1>

        {/* Daily Log Form */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Log Today's Progress</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: 'Weight (kg)', name: 'weight', type: 'number', step: '0.1' },
              { label: 'Systolic BP', name: 'systolic', type: 'number' },
              { label: 'Diastolic BP', name: 'diastolic', type: 'number' },
              { label: 'Sugar Level', name: 'sugarLevel', type: 'number' },
              { label: 'Sleep Hours', name: 'sleepHours', type: 'number', step: '0.5', max: '24' },
              { label: 'Yoga Minutes', name: 'yogaMinutes', type: 'number' }
            ].map((field, idx) => (
              <div key={idx}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  value={field.name.includes('systolic') ? formData.bloodPressure.systolic :
                         field.name.includes('diastolic') ? formData.bloodPressure.diastolic :
                         formData[field.name]}
                  onChange={handleInputChange}
                  step={field.step}
                  max={field.max}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg"
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Mood
              </label>
              <select
                name="mood"
                value={formData.mood}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg"
              >
                <option value="Very Happy">Very Happy 😄</option>
                <option value="Happy">Happy 🙂</option>
                <option value="Neutral">Neutral 😐</option>
                <option value="Sad">Sad 😔</option>
                <option value="Very Sad">Very Sad 😢</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Energy Level ({formData.energyLevel}/10)
              </label>
              <input
                type="range"
                name="energyLevel"
                min="1"
                max="10"
                value={formData.energyLevel}
                onChange={handleInputChange}
                className="w-full"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg"
                placeholder="Add any additional notes about your day..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="md:col-span-2 py-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold rounded-lg hover:shadow-lg transition"
            >
              Log Progress
            </button>
          </form>
        </motion.div>

        {/* Analytics Charts */}
        {analytics && (
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {[
              { title: 'Weight Trend', data: analytics.weightTrend, key: 'value' },
              { title: 'Energy Level Trend', data: analytics.energyTrend, key: 'value' },
              { title: 'Sleep Trend', data: analytics.sleepTrend, key: 'value' },
              { title: 'Blood Pressure Trend', data: analytics.bpTrend, key: 'systolic' }
            ].map((chart, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">{chart.title}</h3>
                {chart.data && chart.data.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    {idx === 3 ? (
                      <LineChart data={chart.data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="systolic" stroke="#0f766e" strokeWidth={2} />
                        <Line type="monotone" dataKey="diastolic" stroke="#14b8a6" strokeWidth={2} />
                      </LineChart>
                    ) : (
                      <LineChart data={chart.data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey={chart.key} stroke="#0f766e" strokeWidth={2} />
                      </LineChart>
                    )}
                  </ResponsiveContainer>
                ) : (
                  <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                    No data available yet
                  </p>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ProgressTracker;
