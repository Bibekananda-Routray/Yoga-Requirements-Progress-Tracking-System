import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAuth } from '../hooks/useAuth';
import { progressAPI, healthAPI, yogaAPI } from '../utils/api';

const Dashboard = () => {
  const { user, token } = useAuth();
  const [healthProfile, setHealthProfile] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [health, recs, ana] = await Promise.all([
          healthAPI.getProfile(token),
          yogaAPI.getRecommendations(token),
          progressAPI.getAnalytics(token)
        ]);
        setHealthProfile(health.data.profile);
        setRecommendations(recs.data.recommendations);
        setAnalytics(ana.data.analytics);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchData();
  }, [token]);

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
        transition={{ duration: 0.6 }}
      >
        {/* Welcome Section */}
        <motion.div
          className="mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome, {user?.name}! 🧘
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Your personalized wellness dashboard
          </p>
        </motion.div>

        {/* Health Profile Summary */}
        {healthProfile && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {[
              { label: 'BMI', value: healthProfile.bmi, unit: '' },
              { label: 'Age', value: healthProfile.age, unit: 'years' },
              { label: 'Weight', value: healthProfile.weight, unit: 'kg' },
              { label: 'Blood Pressure', value: `${healthProfile.bloodPressure?.systolic}/${healthProfile.bloodPressure?.diastolic}`, unit: 'mmHg' }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-teal-600 dark:text-teal-400 mt-2">
                  {stat.value} <span className="text-sm text-gray-500">{stat.unit}</span>
                </p>
              </div>
            ))}
          </motion.div>
        )}

        {/* Recommendations */}
        {recommendations && (
          <motion.div
            className="mb-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Personalized Recommendations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations.asanas.slice(0, 4).map((asana, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{asana.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{asana.sanskritName}</p>
                  <div className="flex items-center justify-between">
                    <span className="inline-block px-3 py-1 bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 text-xs font-semibold rounded-full">
                      {asana.difficultyLevel}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{asana.recommendedDuration || `${asana.duration} min`}</span>
                  </div>
                  {asana.benefits && asana.benefits.length>0 && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">{asana.benefits.slice(0,2).join(', ')}{asana.benefits.length>2?', ...':''}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Analytics */}
        {analytics?.weightTrend && analytics.weightTrend.length > 0 && (
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Weight Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={analytics.weightTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#0f766e" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Energy Level Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analytics.energyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#14b8a6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
