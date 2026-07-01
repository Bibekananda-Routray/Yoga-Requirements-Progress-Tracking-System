import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { yogaAPI } from '../utils/api';
import { FaSearch } from 'react-icons/fa';

const YogaLibrary = () => {
  const [asanas, setAsanas] = useState([]);
  const [pranayamas, setPranayamas] = useState([]);
  const [tab, setTab] = useState('asanas');
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (tab === 'asanas') {
          const response = await yogaAPI.getAsanas({
            search,
            difficulty: difficulty || undefined,
            page
          });
          setAsanas(response.data.asanas);
        } else {
          const response = await yogaAPI.getPranayama({
            search,
            difficulty: difficulty || undefined,
            page
          });
          setPranayamas(response.data.pranayamas);
        }
      } catch (error) {
        console.error('Error fetching yoga data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [tab, search, difficulty, page]);

  const currentData = tab === 'asanas' ? asanas : pranayamas;

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-lime-50 dark:from-gray-900 dark:to-gray-800 p-4 sm:p-8">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Yoga Library</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          {['asanas', 'pranayama'].map(tabName => (
            <button
              key={tabName}
              onClick={() => {
                setTab(tabName);
                setPage(1);
              }}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                tab === tabName
                  ? 'bg-teal-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {tabName === 'asanas' ? 'Yoga Asanas' : 'Pranayama'}
            </button>
          ))}
        </div>

        {/* Search and Filters */}
        <motion.div
          className="mb-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg"
              />
            </div>

            <select
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value);
                setPage(1);
              }}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg"
            >
              <option value="">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </motion.div>

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-teal-600"></div>
          </div>
        ) : (
          <>
            {/* Yoga Practices Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {currentData.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="p-6 md:w-2/3">
                      <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-2">
                        {item.name} <span className="text-lg text-gray-600 dark:text-gray-400">({item.sanskritName})</span>
                      </h3>

                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                        <strong>Procedure:</strong> {item.procedure || item.steps?.join(' ') || item.description}
                      </p>

                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                        <strong>Who should do:</strong> {item.suitableConditions?.join(', ') || 'General practice'}
                      </p>

                      <p className="text-sm text-red-600 dark:text-red-400 mb-2">
                        <strong>Who should avoid:</strong> {item.avoidConditions?.join(', ') || '—'}
                      </p>

                      {item.benefits && item.benefits.length > 0 && (
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                          <strong>Benefits:</strong> {item.benefits.join(', ')}
                        </p>
                      )}

                      <div className="flex items-center gap-4 mt-3">
                        {item.videoUrl && (
                          <a
                            href={item.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-teal-600 dark:text-teal-300 underline"
                          >
                            YouTube Link
                          </a>
                        )}

                        <span className="text-xs bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full font-semibold">
                          {item.difficultyLevel}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {item.recommendedDuration || (item.duration ? `${item.duration} min` : '—')}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Pagination */}
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-4 py-2 text-gray-700 dark:text-gray-300">
                Page {page}
              </span>
              <button
                onClick={() => setPage(page + 1)}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg"
              >
                Next
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default YogaLibrary;
