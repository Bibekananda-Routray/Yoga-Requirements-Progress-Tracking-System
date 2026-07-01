import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSpa, FaHeartPulse, FaChartLine } from 'react-icons/fa6';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-green-50 to-lime-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <motion.div
        className="pt-20 pb-10 px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-teal-600 to-lime-500 bg-clip-text text-transparent mb-6"
          variants={itemVariants}
        >
          Transform Your Health Journey
        </motion.h1>

        <motion.p
          className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12"
          variants={itemVariants}
        >
          Discover personalized yoga practices tailored to your unique health profile. Track your progress and achieve your wellness goals with our intelligent recommendation engine.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          variants={itemVariants}
        >
          <Link
            to="/register"
            className="px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Get Started Free
          </Link>
          <Link
            to="/login"
            className="px-8 py-4 border-2 border-teal-600 text-teal-600 dark:text-teal-400 rounded-lg font-semibold hover:bg-teal-50 dark:hover:bg-gray-800 transition-all duration-300"
          >
            Sign In
          </Link>
        </motion.div>
      </motion.div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.h2
          className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white"
          variants={itemVariants}
        >
          Why Choose Us?
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {[
            {
              icon: FaSpa,
              title: 'AI-Powered Recommendations',
              description: '100+ curated yoga poses and pranayama techniques recommended based on your health profile'
            },
            {
              icon: FaHeartPulse,
              title: 'Health Tracking',
              description: 'Monitor BMI, blood pressure, sugar levels, and mood with detailed health profile management'
            },
            {
              icon: FaChartLine,
              title: 'Progress Analytics',
              description: 'Beautiful charts and visualizations to track your wellness journey over time'
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              className="p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300 backdrop-blur-md bg-opacity-80"
              variants={itemVariants}
            >
              <feature.icon className="text-4xl text-teal-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
      >
        <motion.h2
          className="text-4xl font-bold mb-8 text-gray-900 dark:text-white"
          variants={itemVariants}
        >
          Ready to Begin Your Yoga Journey?
        </motion.h2>
        <motion.p
          className="text-lg text-gray-600 dark:text-gray-400 mb-8"
          variants={itemVariants}
        >
          Join thousands of users transforming their health with personalized yoga recommendations.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Link
            to="/register"
            className="inline-block px-10 py-4 bg-gradient-to-r from-teal-600 to-lime-500 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Start Your Free Trial
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;
