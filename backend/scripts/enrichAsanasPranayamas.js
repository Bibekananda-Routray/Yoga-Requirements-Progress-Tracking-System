require('dotenv').config({ path: __dirname + '/../.env' });
const connectDB = require('../config/database');
const YogaAsana = require('../models/YogaAsana');
const Pranayama = require('../models/Pranayama');

const run = async () => {
  try {
    await connectDB();
    console.log('Connected for enrichment.');

    const asanas = await YogaAsana.find({});
    console.log(`Found ${asanas.length} asanas; updating...`);

    for (const a of asanas) {
      const updates = {};
      if ((!a.procedure || a.procedure.trim() === '') && a.steps && a.steps.length) {
        updates.procedure = a.steps.map((s, i) => `${i + 1}. ${s}`).join('\n');
      }
      if (!a.whenToDo || a.whenToDo.trim() === '') {
        updates.whenToDo = 'Preferably in the morning on an empty stomach, or as advised by your teacher.';
      }
      if (!a.recommendedDuration || a.recommendedDuration.trim() === '') {
        updates.recommendedDuration = a.duration ? `${a.duration} minutes` : 'As tolerated';
      }
      if (!a.imageUrl) {
        updates.imageUrl = a.imageUrl || 'https://via.placeholder.com/400x300?text=Yoga+Asana';
      }
      if (!a.videoUrl) {
        updates.videoUrl = a.videoUrl || '';
      }

      if (Object.keys(updates).length) {
        await YogaAsana.updateOne({ _id: a._id }, { $set: updates });
      }
    }

    const pranayamas = await Pranayama.find({});
    console.log(`Found ${pranayamas.length} pranayamas; updating...`);

    for (const p of pranayamas) {
      const updates = {};
      if ((!p.procedure || p.procedure.trim() === '') && p.steps && p.steps.length) {
        updates.procedure = p.steps.map((s, i) => `${i + 1}. ${s}`).join('\n');
      }
      if (!p.whenToDo || p.whenToDo.trim() === '') {
        updates.whenToDo = 'Preferably seated in the morning or evening in a quiet place.';
      }
      if (!p.recommendedDuration || p.recommendedDuration.trim() === '') {
        updates.recommendedDuration = p.duration ? `${p.duration} minutes` : 'As tolerated';
      }
      if (!p.imageUrl) {
        updates.imageUrl = p.imageUrl || 'https://via.placeholder.com/400x300?text=Pranayama';
      }
      if (!p.videoUrl) {
        updates.videoUrl = p.videoUrl || '';
      }

      if (Object.keys(updates).length) {
        await Pranayama.updateOne({ _id: p._id }, { $set: updates });
      }
    }

    console.log('Enrichment completed.');
    process.exit(0);
  } catch (err) {
    console.error('Enrichment error:', err);
    process.exit(1);
  }
};

run();
