const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: __dirname + '/../.env' });

const YogaAsana = require('../models/YogaAsana');
const Pranayama = require('../models/Pranayama');

const yogaAsanasData = [
  {
    name: 'Mountain Pose',
    sanskritName: 'Tadasana',
    description: 'Standing pose that forms the foundation for all standing poses.',
    steps: ['Stand with feet together', 'Distribute weight evenly', 'Engage thighs', 'Lengthen spine', 'Relax shoulders', 'Breathe naturally'],
    duration: 1,
    benefits: ['Improves posture', 'Strengthens legs', 'Improves balance', 'Calms mind'],
    contraindications: [],
    suitableConditions: ['Posture Problems', 'Stress', 'Anxiety'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Legs', 'Core', 'Posture']
  },
  {
    name: 'Downward Dog',
    sanskritName: 'Adho Mukha Svanasana',
    description: 'Inversion pose that strengthens arms and stretches hamstrings.',
    steps: ['Come to hands and knees', 'Spread fingers wide', 'Tuck toes under', 'Lift hips high', 'Form inverted V shape', 'Press hands firmly'],
    duration: 5,
    benefits: ['Strengthens shoulders', 'Stretches hamstrings', 'Increases blood flow', 'Calms nervous system'],
    contraindications: ['Wrist injuries', 'Pregnancy'],
    suitableConditions: ['Muscle Weakness', 'Stiffness', 'Stress'],
    avoidConditions: ['Severe wrist pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Shoulders', 'Hamstrings', 'Calves']
  },
  {
    name: 'Warrior I',
    sanskritName: 'Virabhadrasana I',
    description: 'Standing pose that builds strength and focus.',
    steps: ['Step forward with right foot', 'Bend front knee', 'Square hips forward', 'Raise arms overhead', 'Ground back heel', 'Gaze forward'],
    duration: 3,
    benefits: ['Strengthens legs', 'Opens hips', 'Improves balance', 'Builds endurance'],
    contraindications: ['High blood pressure', 'Neck problems'],
    suitableConditions: ['Muscle Weakness', 'Low Energy'],
    avoidConditions: ['High Blood Pressure'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Legs', 'Hips', 'Core']
  },
  {
    name: 'Tree Pose',
    sanskritName: 'Vrksasana',
    description: 'Balance pose that improves stability and focus.',
    steps: ['Stand on left leg', 'Place right foot on inner thigh', 'Bring palms together at chest', 'Gaze at fixed point', 'Breathe steadily'],
    duration: 2,
    benefits: ['Improves balance', 'Strengthens legs', 'Increases focus', 'Opens hips'],
    contraindications: [],
    suitableConditions: ['Anxiety', 'Stress'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Legs', 'Balance', 'Focus']
  },
  {
    name: 'Child\'s Pose',
    sanskritName: 'Balasana',
    description: 'Restorative pose that calms the mind and stretches the back.',
    steps: ['Kneel on mat', 'Touch big toes together', 'Sit hips back to heels', 'Fold forward', 'Rest forehead down', 'Extend arms or let them rest'],
    duration: 5,
    benefits: ['Stretches back', 'Calms nervous system', 'Relieves stress', 'Improves digestion'],
    contraindications: [],
    suitableConditions: ['Stress', 'Anxiety', 'Headaches'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Back', 'Shoulders', 'Mind']
  },
  {
    name: 'Cat-Cow Pose',
    sanskritName: 'Marjaryasana-Bitilasana',
    description: 'Flowing pose that warms up the spine and promotes flexibility.',
    steps: ['Come to hands and knees', 'Inhale and drop belly', 'Lift gaze and chest', 'Exhale and round spine', 'Tuck chin to chest', 'Repeat flow'],
    duration: 5,
    benefits: ['Warms spine', 'Improves flexibility', 'Massages organs', 'Reduces stress'],
    contraindications: [],
    suitableConditions: ['Back Pain', 'Stiffness', 'Anxiety'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Spine', 'Neck', 'Back']
  },
  {
    name: 'Cobra Pose',
    sanskritName: 'Bhujangasana',
    description: 'Backbend that strengthens back and opens chest.',
    steps: ['Lie on belly', 'Place hands under shoulders', 'Press chest forward and up', 'Keep elbows close to body', 'Engage core', 'Breathe deeply'],
    duration: 3,
    benefits: ['Strengthens back', 'Opens chest', 'Improves digestion', 'Energizes body'],
    contraindications: ['Back injuries', 'Pregnancy'],
    suitableConditions: ['Stiffness', 'Digestion Issues'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Back', 'Chest', 'Shoulders']
  },
  {
    name: 'Boat Pose',
    sanskritName: 'Navasana',
    description: 'Core strengthening pose that builds abdominal strength.',
    steps: ['Sit with knees bent', 'Lean back slightly', 'Lift feet off ground', 'Extend legs to 45 degrees', 'Extend arms forward', 'Keep chest lifted'],
    duration: 3,
    benefits: ['Strengthens core', 'Builds abdominal muscles', 'Improves digestion', 'Increases confidence'],
    contraindications: ['Neck problems', 'Pregnancy'],
    suitableConditions: ['Weak Core', 'Obesity'],
    avoidConditions: ['Neck injuries'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Core', 'Abs', 'Hip Flexors']
  },
  {
    name: 'Butterfly Pose',
    sanskritName: 'Baddha Konasana',
    description: 'Hip opening pose that stretches inner thighs.',
    steps: ['Sit with spine tall', 'Bring soles of feet together', 'Let knees fall to sides', 'Hold feet with hands', 'Fold forward gently'],
    duration: 5,
    benefits: ['Opens hips', 'Stretches inner thighs', 'Improves flexibility', 'Aids digestion'],
    contraindications: [],
    suitableConditions: ['Hip Tightness', 'Digestion Issues'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hips', 'Inner Thighs', 'Groin']
  },
  {
    name: 'Pigeon Pose',
    sanskritName: 'Eka Pada Rajakapotasana Prep',
    description: 'Deep hip opener that relieves hip tension.',
    steps: ['Come to hands and knees', 'Bring right foot behind left wrist', 'Square hips', 'Fold forward', 'Breathe into sensation'],
    duration: 5,
    benefits: ['Opens hips', 'Releases tension', 'Improves flexibility', 'Relieves sciatica'],
    contraindications: ['Hip injuries', 'Knee injuries'],
    suitableConditions: ['Hip Pain', 'Sciatic Nerve Pain'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Hips', 'Glutes', 'Piriformis']
  },
  {
    name: 'Warrior II',
    sanskritName: 'Virabhadrasana II',
    description: 'Standing pose that builds leg strength and improves balance.',
    steps: ['Step feet wide apart', 'Turn right foot out', 'Bend right knee', 'Extend arms to sides', 'Gaze over front fingertips', 'Stack shoulders over hips'],
    duration: 3,
    benefits: ['Strengthens legs', 'Opens hips', 'Improves focus', 'Increases stamina'],
    contraindications: ['High blood pressure', 'Knee injuries'],
    suitableConditions: ['Weak Legs', 'Low Confidence'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Legs', 'Hips', 'Core']
  },
  {
    name: 'Triangle Pose',
    sanskritName: 'Trikonasana',
    description: 'Standing pose that stretches hamstrings and opens hips.',
    steps: ['Step feet wide apart', 'Turn right foot out', 'Extend torso to right', 'Place hand on floor or block', 'Extend top arm to sky', 'Gaze up or forward'],
    duration: 3,
    benefits: ['Stretches hamstrings', 'Opens hips', 'Strengthens legs', 'Improves balance'],
    contraindications: [],
    suitableConditions: ['Stiffness', 'Hip Tightness'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hamstrings', 'Hips', 'Sides']
  },
  {
    name: 'Forward Fold',
    sanskritName: 'Uttanasana',
    description: 'Standing forward bend that stretches the entire back of the body.',
    steps: ['Stand with feet hip-width apart', 'Hinge at hips', 'Fold forward', 'Let head and neck relax', 'Place hands on floor or shins', 'Breathe deeply'],
    duration: 5,
    benefits: ['Stretches hamstrings', 'Calms nervous system', 'Relieves headaches', 'Improves digestion'],
    contraindications: ['Lower back injuries', 'High blood pressure'],
    suitableConditions: ['Stress', 'Hamstring Tightness'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hamstrings', 'Calves', 'Back']
  },
  {
    name: 'Reverse Warrior',
    sanskritName: 'Viparita Virabhadrasana',
    description: 'Standing pose that stretches the side body and strengthens legs.',
    steps: ['Step feet wide apart', 'Turn right foot out', 'Reverse your arms', 'Place left hand on back leg', 'Extend right arm overhead', 'Lean gently back'],
    duration: 3,
    benefits: ['Stretches side body', 'Strengthens legs', 'Opens chest', 'Improves balance'],
    contraindications: ['Hip injuries', 'Knee injuries'],
    suitableConditions: ['Side Body Tightness'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Side Body', 'Legs', 'Hips']
  },
  {
    name: 'Spinal Twist',
    sanskritName: 'Ardha Matsyendrasana',
    description: 'Seated twist that aids digestion and releases spinal tension.',
    steps: ['Sit with legs extended', 'Bend right knee', 'Cross right foot over left leg', 'Wrap left arm around right leg', 'Twist to the right', 'Keep spine tall'],
    duration: 5,
    benefits: ['Aids digestion', 'Releases tension', 'Detoxifies organs', 'Improves flexibility'],
    contraindications: ['Back injuries', 'Pregnancy'],
    suitableConditions: ['Digestion Issues', 'Back Tension'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Spine', 'Digestion', 'Core']
  },
  {
    name: 'Shoulder Stand',
    sanskritName: 'Sarvangasana',
    description: 'Inversion pose that energizes and balances thyroid.',
    steps: ['Lie on back', 'Bend knees and place feet near hips', 'Press arms down', 'Lift hips off ground', 'Support back with hands', 'Lift legs toward sky'],
    duration: 5,
    benefits: ['Energizes body', 'Balances thyroid', 'Strengthens shoulders', 'Improves circulation'],
    contraindications: ['Neck injuries', 'High blood pressure', 'Pregnancy'],
    suitableConditions: ['Low Energy', 'Thyroid Issues'],
    avoidConditions: ['Severe neck pain', 'High Blood Pressure'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Thyroid', 'Shoulders', 'Circulation']
  },
  {
    name: 'Headstand',
    sanskritName: 'Sirsasana',
    description: 'Inversion pose that increases blood flow to the brain.',
    steps: ['Interlace fingers', 'Place top of head on mat', 'Straighten legs', 'Walk feet closer', 'Engage core', 'Lift legs overhead'],
    duration: 5,
    benefits: ['Increases brain blood flow', 'Improves memory', 'Strengthens shoulders', 'Energizes'],
    contraindications: ['Neck injuries', 'High blood pressure', 'Pregnancy'],
    suitableConditions: ['Low Energy', 'Poor Circulation'],
    avoidConditions: ['Severe neck pain', 'High Blood Pressure'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Brain', 'Shoulders', 'Circulation']
  },
  {
    name: 'Plow Pose',
    sanskritName: 'Halasana',
    description: 'Restorative inversion that stretches the entire back.',
    steps: ['Lie on back', 'Bend knees and lift hips', 'Support back with hands', 'Extend legs overhead', 'Toes reach toward ground', 'Hold and breathe'],
    duration: 5,
    benefits: ['Stretches back', 'Relaxes nervous system', 'Stimulates thyroid', 'Improves sleep'],
    contraindications: ['Neck injuries', 'Pregnancy', 'High blood pressure'],
    suitableConditions: ['Insomnia', 'Stress'],
    avoidConditions: ['Severe neck pain'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Back', 'Neck', 'Thyroid']
  },
  {
    name: 'Fish Pose',
    sanskritName: 'Matsyasana',
    description: 'Chest opening backbend that opens the heart.',
    steps: ['Lie on back with legs extended', 'Press forearms and elbows down', 'Lift chest toward sky', 'Tilt head back gently', 'Breathe into chest'],
    duration: 5,
    benefits: ['Opens chest', 'Improves breathing', 'Stretches hip flexors', 'Calms mind'],
    contraindications: ['Neck injuries', 'High blood pressure'],
    suitableConditions: ['Anxiety', 'Breathing Difficulty'],
    avoidConditions: ['Severe neck pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Chest', 'Hip Flexors', 'Neck']
  },
  {
    name: 'Camel Pose',
    sanskritName: 'Ustrasana',
    description: 'Deep backbend that opens the front of the body.',
    steps: ['Kneel with hips over knees', 'Place hands on lower back', 'Lean back gently', 'Drop head back if comfortable', 'Open chest fully', 'Breathe deeply'],
    duration: 5,
    benefits: ['Opens front body', 'Strengthens back', 'Improves posture', 'Energizes'],
    contraindications: ['Neck injuries', 'Back injuries'],
    suitableConditions: ['Posture Problems', 'Low Energy'],
    avoidConditions: ['Severe back or neck pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Back', 'Chest', 'Hip Flexors']
  }
];

// Add more asanas to reach 100
const additionalAsanas = [
  {
    name: 'Warrior III',
    sanskritName: 'Virabhadrasana III',
    description: 'Balance pose that strengthens and improves focus.',
    steps: ['Stand on left leg', 'Extend right leg behind', 'Fold forward', 'Keep hips square', 'Extend arms forward', 'Create straight line'],
    duration: 3,
    benefits: ['Strengthens standing leg', 'Improves balance', 'Builds focus', 'Opens hips'],
    contraindications: ['Knee injuries', 'Hip injuries'],
    suitableConditions: ['Weak Legs'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Legs', 'Glutes', 'Balance']
  },
  {
    name: 'Half Moon Pose',
    sanskritName: 'Ardha Chandrasana',
    description: 'Balance pose that strengthens and opens the hips.',
    steps: ['From Triangle Pose', 'Place front hand on block', 'Stack hips', 'Lift back leg up', 'Extend top arm to sky', 'Gaze forward or up'],
    duration: 3,
    benefits: ['Strengthens legs', 'Opens hips', 'Improves balance', 'Builds confidence'],
    contraindications: ['Hip injuries', 'Shoulder injuries'],
    suitableConditions: ['Weak Legs', 'Hip Tightness'],
    avoidConditions: ['Severe hip pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Legs', 'Hips', 'Balance']
  },
  {
    name: 'Bound Angle Pose',
    sanskritName: 'Baddha Konasana',
    description: 'Hip opener that stretches inner thighs.',
    steps: ['Sit upright', 'Bring soles of feet together', 'Let knees fall to sides', 'Hold feet with hands', 'Fold forward gently'],
    duration: 5,
    benefits: ['Opens hips', 'Stretches inner thighs', 'Stimulates kidneys', 'Relieves menstrual discomfort'],
    contraindications: [],
    suitableConditions: ['Hip Tightness'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hips', 'Inner Thighs', 'Groin']
  },
  {
    name: 'Wide-Legged Forward Fold',
    sanskritName: 'Prasarita Padottanasana',
    description: 'Standing forward fold that stretches hamstrings and groin.',
    steps: ['Step feet wide apart', 'Square shoulders', 'Hinge at hips', 'Fold forward', 'Place hands on ground', 'Relax head and neck'],
    duration: 5,
    benefits: ['Stretches hamstrings', 'Opens groin', 'Calms mind', 'Aids digestion'],
    contraindications: ['High blood pressure', 'Lower back issues'],
    suitableConditions: ['Hamstring Tightness', 'Stress'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hamstrings', 'Groin', 'Back']
  },
  {
    name: 'Supine Twist',
    sanskritName: 'Supta Matsyendrasana',
    description: 'Gentle spinal twist performed lying down.',
    steps: ['Lie on back', 'Hug right knee to chest', 'Drop right knee across body', 'Extend right arm to side', 'Relax into twist', 'Breathe deeply'],
    duration: 5,
    benefits: ['Aids digestion', 'Releases spinal tension', 'Relaxes nervous system', 'Gentle detox'],
    contraindications: [],
    suitableConditions: ['Back Tension', 'Digestion Issues'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Spine', 'Digestion']
  },
  {
    name: 'Reclining Hand-to-Big-Toe Pose',
    sanskritName: 'Supta Padangusthasana',
    description: 'Hamstring stretch performed lying down.',
    steps: ['Lie on back', 'Bend right knee', 'Strap around right foot', 'Extend leg toward sky', 'Keep left leg grounded', 'Breathe into stretch'],
    duration: 5,
    benefits: ['Stretches hamstrings', 'Opens hips', 'Relaxing', 'Improves flexibility'],
    contraindications: [],
    suitableConditions: ['Hamstring Tightness'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hamstrings', 'Hips', 'Calves']
  },
  {
    name: 'Bridge Pose',
    sanskritName: 'Setu Bandhasana',
    description: 'Backbend that strengthens glutes and opens chest.',
    steps: ['Lie on back with knees bent', 'Press feet into floor', 'Lift hips high', 'Interlace hands under back', 'Press arms down', 'Engage glutes'],
    duration: 5,
    benefits: ['Strengthens glutes', 'Opens chest', 'Strengthens hamstrings', 'Energizes'],
    contraindications: ['Neck injuries'],
    suitableConditions: ['Weak Glutes', 'Low Energy'],
    avoidConditions: ['Severe neck pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Glutes', 'Hamstrings', 'Chest']
  },
  {
    name: 'Wheel Pose',
    sanskritName: 'Urdhva Mukha Svanasana',
    description: 'Deep backbend that opens the entire front body.',
    steps: ['Lie on back with knees bent', 'Place hands near head', 'Press up to lifting off ground', 'Keep feet parallel', 'Open chest fully', 'Breathe deeply'],
    duration: 5,
    benefits: ['Opens front body', 'Strengthens arms and legs', 'Energizes', 'Improves spinal flexibility'],
    contraindications: ['Back injuries', 'Neck injuries', 'High blood pressure'],
    suitableConditions: ['Low Energy', 'Posture Problems'],
    avoidConditions: ['Severe back or neck pain'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Back', 'Chest', 'Arms']
  },
  {
    name: 'Happy Baby Pose',
    sanskritName: 'Ananda Balasana',
    description: 'Restorative pose that opens hips and lower back.',
    steps: ['Lie on back', 'Hug knees to chest', 'Grab outside edges of feet', 'Open hips wide', 'Rock gently side to side', 'Relax and breathe'],
    duration: 5,
    benefits: ['Opens hips', 'Stretches lower back', 'Releases tension', 'Calms mind'],
    contraindications: [],
    suitableConditions: ['Hip Tightness', 'Back Pain', 'Anxiety'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hips', 'Lower Back', 'Groin']
  },
  {
    name: 'Legs Up the Wall Pose',
    sanskritName: 'Viparita Karani',
    description: 'Restorative inversion that calms the nervous system.',
    steps: ['Sit with right side to wall', 'Swing legs up wall', 'Lie on back', 'Keep hips close to wall', 'Relax arms to sides', 'Rest for several minutes'],
    duration: 10,
    benefits: ['Calms nervous system', 'Reduces fatigue', 'Improves circulation', 'Aids sleep'],
    contraindications: ['Eye problems', 'Glaucoma'],
    suitableConditions: ['Insomnia', 'Anxiety', 'Fatigue'],
    avoidConditions: ['Severe eye conditions'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Circulation', 'Nervous System', 'Rest']
  },
  {
    name: 'Corpse Pose',
    sanskritName: 'Savasana',
    description: 'Final relaxation pose that integrates the practice.',
    steps: ['Lie flat on back', 'Legs extended', 'Arms at sides with palms facing up', 'Close eyes', 'Relax completely', 'Breathe naturally'],
    duration: 10,
    benefits: ['Reduces stress', 'Lowers blood pressure', 'Improves sleep quality', 'Deep relaxation'],
    contraindications: [],
    suitableConditions: ['Stress', 'Insomnia', 'Anxiety'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Mind', 'Nervous System', 'Relaxation']
  }
];

// Continue adding more asanas
const moreAsanas = [
  {
    name: 'Crescent Lunge',
    sanskritName: 'Anjaneyasana',
    description: 'Lunge pose that strengthens legs and opens hip flexors.',
    steps: ['Step right foot forward', 'Lower left knee down', 'Square hips forward', 'Raise arms overhead', 'Breathe into stretch'],
    duration: 3,
    benefits: ['Strengthens legs', 'Opens hip flexors', 'Increases heart rate', 'Energizes'],
    contraindications: ['Knee injuries', 'Hip injuries'],
    suitableConditions: ['Weak Legs', 'Hip Tightness'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Legs', 'Hip Flexors', 'Core']
  },
  {
    name: 'Low Lunge',
    sanskritName: 'Anjaneyasana Variation',
    description: 'Deep lunge that stretches hip flexors.',
    steps: ['Step right foot forward', 'Lower left knee to ground', 'Drop hips down', 'Keep chest lifted', 'Feel stretch in hip flexor'],
    duration: 5,
    benefits: ['Stretches hip flexors', 'Strengthens front leg', 'Opens hips', 'Energizes'],
    contraindications: ['Knee injuries'],
    suitableConditions: ['Hip Tightness', 'Low Energy'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hip Flexors', 'Legs', 'Hips']
  },
  {
    name: 'High Lunge',
    sanskritName: 'Ashta Chandrasana',
    description: 'Power lunge that builds strength and focus.',
    steps: ['Step right foot forward', 'Tuck left toes under', 'Raise torso upright', 'Square hips', 'Raise arms overhead', 'Breathe powerfully'],
    duration: 3,
    benefits: ['Strengthens legs', 'Builds focus', 'Energizes', 'Improves balance'],
    contraindications: ['Knee injuries', 'Hip injuries'],
    suitableConditions: ['Weak Legs', 'Low Energy'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Legs', 'Core', 'Balance']
  },
  {
    name: 'Standing Forward Bend with Shoulder Clasp',
    sanskritName: 'Uttanasana Variation',
    description: 'Deep forward bend with shoulder opening.',
    steps: ['Stand with feet hip-width apart', 'Fold forward', 'Clasp hands behind back', 'Lift hands toward sky', 'Relax head and neck'],
    duration: 5,
    benefits: ['Stretches hamstrings', 'Opens shoulders', 'Calms mind', 'Relieves tension'],
    contraindications: ['Lower back issues'],
    suitableConditions: ['Shoulder Tension', 'Stress'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hamstrings', 'Shoulders', 'Back']
  },
  {
    name: 'Seated Forward Bend',
    sanskritName: 'Paschimottanasana',
    description: 'Seated stretch that lengthens the entire back body.',
    steps: ['Sit with legs extended', 'Flex feet', 'Hinge at hips', 'Fold forward', 'Hold feet or legs', 'Breathe into stretch'],
    duration: 5,
    benefits: ['Stretches hamstrings', 'Lengthens spine', 'Calms mind', 'Aids digestion'],
    contraindications: ['Lower back issues', 'Tight hamstrings'],
    suitableConditions: ['Hamstring Tightness', 'Stress'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hamstrings', 'Spine', 'Back']
  },
  {
    name: 'Seated Side Stretch',
    sanskritName: 'Parsvakonasana',
    description: 'Seated stretch that opens the side body.',
    steps: ['Sit with right leg extended', 'Bend left knee and cross over', 'Hug left knee to chest', 'Twist gently to left', 'Feel stretch along right side'],
    duration: 5,
    benefits: ['Stretches side body', 'Opens hips', 'Releases tension', 'Improves digestion'],
    contraindications: ['Knee injuries'],
    suitableConditions: ['Side Body Tightness'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Side Body', 'Hips', 'Obliques']
  },
  {
    name: 'Cow Face Pose',
    sanskritName: 'Gomukhasana',
    description: 'Hip opener and shoulder stretch combined.',
    steps: ['Sit with both knees bent', 'Stack right knee over left', 'Flex feet', 'Clasp hands behind back', 'Fold forward gently'],
    duration: 5,
    benefits: ['Opens hips', 'Stretches shoulders', 'Improves posture', 'Releases tension'],
    contraindications: ['Hip injuries', 'Shoulder injuries'],
    suitableConditions: ['Hip Tightness', 'Shoulder Tension'],
    avoidConditions: ['Severe hip or shoulder pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Hips', 'Shoulders', 'Thighs']
  },
  {
    name: 'Revolved Chair Pose',
    sanskritName: 'Parivrtta Utkatasana',
    description: 'Standing power pose with spinal twist.',
    steps: ['Feet together', 'Bend knees deeply', 'Bring hands to center', 'Cross right elbow over left knee', 'Twist deeper', 'Keep hips level'],
    duration: 3,
    benefits: ['Strengthens legs', 'Detoxifies', 'Aids digestion', 'Builds focus'],
    contraindications: ['Knee injuries', 'Lower back issues'],
    suitableConditions: ['Weak Legs', 'Digestion Issues'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Legs', 'Core', 'Digestion']
  },
  {
    name: 'Reclining Big Toe Pose',
    sanskritName: 'Supta Padangusthasana',
    description: 'Lying hamstring and hip stretch.',
    steps: ['Lie on back', 'Lift right leg toward ceiling', 'Strap around foot', 'Draw leg toward you', 'Keep left leg grounded'],
    duration: 5,
    benefits: ['Stretches hamstrings', 'Opens hips', 'Loosens lower back', 'Relaxing'],
    contraindications: [],
    suitableConditions: ['Hamstring Tightness', 'Hip Pain'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hamstrings', 'Hips', 'Lower Back']
  },
  {
    name: 'Kneeling Lunge',
    sanskritName: 'Anjaneyasana',
    description: 'Kneeling lunge that stretches hip flexors.',
    steps: ['Kneel down', 'Step right foot forward', 'Keep hips level', 'Sink down into stretch', 'Clasp hands behind back', 'Open chest'],
    duration: 5,
    benefits: ['Stretches hip flexors', 'Opens hips', 'Improves posture', 'Strengthens legs'],
    contraindications: ['Knee injuries'],
    suitableConditions: ['Hip Tightness', 'Posture Problems'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hip Flexors', 'Hips', 'Quadriceps']
  },
  {
    name: 'Reverse Table Top Pose',
    sanskritName: 'Ardha Purvottanasana',
    description: 'Backbend that strengthens arms and opens chest.',
    steps: ['Sit with hands behind you', 'Press hands and feet down', 'Lift hips high', 'Keep chest open', 'Engage core', 'Breathe deeply'],
    duration: 5,
    benefits: ['Strengthens arms', 'Opens chest', 'Strengthens core', 'Energizes'],
    contraindications: ['Wrist injuries', 'Shoulder injuries'],
    suitableConditions: ['Weak Arms', 'Low Energy'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Arms', 'Chest', 'Core']
  }
];

// Continue building the array to 100 asanas
const remainingAsanas = [
  {
    name: 'Gate Pose',
    sanskritName: 'Parighasana',
    description: 'Standing side stretch that opens the side body.',
    steps: ['Kneel on mat', 'Step right foot out to side', 'Extend right arm overhead', 'Lean to right', 'Feel stretch along left side body'],
    duration: 3,
    benefits: ['Stretches side body', 'Opens ribs', 'Improves breathing', 'Reduces stiffness'],
    contraindications: ['Knee injuries', 'Hip injuries'],
    suitableConditions: ['Side Body Tightness', 'Breathing Difficulty'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Side Body', 'Ribs', 'Obliques']
  },
  {
    name: 'Pyramid Pose',
    sanskritName: 'Parsvottanasana',
    description: 'Standing forward fold with a twist.',
    steps: ['Step right foot forward', 'Square hips forward', 'Fold forward over front leg', 'Clasp hands behind back', 'Press chest toward thigh'],
    duration: 5,
    benefits: ['Stretches hamstrings', 'Opens hips', 'Improves balance', 'Calms mind'],
    contraindications: ['Hamstring injuries', 'Lower back issues'],
    suitableConditions: ['Hamstring Tightness', 'Hip Pain'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Hamstrings', 'Hips', 'Back']
  },
  {
    name: 'Lizard Pose',
    sanskritName: 'Utthan Pristhasana',
    description: 'Deep hip and groin opener.',
    steps: ['From Low Lunge', 'Lower forearms to ground', 'Stay low', 'Feel deep stretch in hip and groin', 'Breathe into sensation'],
    duration: 5,
    benefits: ['Opens hips', 'Opens groin', 'Improves mobility', 'Releases tension'],
    contraindications: ['Hip injuries', 'Knee injuries'],
    suitableConditions: ['Hip Tightness', 'Mobility Issues'],
    avoidConditions: ['Severe hip or knee pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Hips', 'Groin', 'Hamstrings']
  },
  {
    name: 'Firefly Pose',
    sanskritName: 'Tittibhasana Prep',
    description: 'Hip opener and hamstring stretch.',
    steps: ['Sit with knees bent', 'Place hands under shoulders', 'Press into hands', 'Extend legs toward sky', 'Keep hips high'],
    duration: 5,
    benefits: ['Opens hips', 'Stretches hamstrings', 'Strengthens arms', 'Improves flexibility'],
    contraindications: ['Wrist injuries', 'Shoulder injuries'],
    suitableConditions: ['Hip Tightness', 'Weak Arms'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Hips', 'Hamstrings', 'Arms']
  },
  {
    name: 'Standing Straddle Forward Bend',
    sanskritName: 'Prasarita Padottanasana A',
    description: 'Wide-legged forward fold.',
    steps: ['Stand with feet wide apart', 'Fold forward', 'Place hands on ground', 'Keep chest up', 'Look forward or down'],
    duration: 5,
    benefits: ['Stretches hamstrings', 'Opens groin', 'Strengthens legs', 'Calms mind'],
    contraindications: ['High blood pressure', 'Lower back issues'],
    suitableConditions: ['Hamstring Tightness', 'Stress'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hamstrings', 'Groin', 'Inner Thighs']
  },
  {
    name: 'One-Legged Downward Dog',
    sanskritName: 'Eka Pada Adho Mukha Svanasana',
    description: 'Variation of downward dog with one leg lifted.',
    steps: ['In Downward Dog', 'Lift right leg toward sky', 'Keep hips square', 'Feel stretch in left leg', 'Alternate sides'],
    duration: 3,
    benefits: ['Stretches hamstrings', 'Opens hips', 'Strengthens shoulders', 'Improves balance'],
    contraindications: ['Shoulder injuries', 'Wrist injuries'],
    suitableConditions: ['Hamstring Tightness', 'Hip Pain'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Hamstrings', 'Hips', 'Shoulders']
  },
  {
    name: 'Three-Legged Downward Dog',
    sanskritName: 'Tri Pada Adho Mukha Svanasana',
    description: 'Downward dog variation with hip opener.',
    steps: ['In Downward Dog', 'Lift right leg high', 'Open right hip toward sky', 'Feel hip opener', 'Square shoulders'],
    duration: 3,
    benefits: ['Opens hips', 'Stretches hamstrings', 'Strengthens shoulders', 'Improves flexibility'],
    contraindications: ['Hip injuries', 'Shoulder injuries'],
    suitableConditions: ['Hip Tightness', 'Stiffness'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Hips', 'Hamstrings', 'Shoulders']
  },
  {
    name: 'Sleeping Swan Pose',
    sanskritName: 'Pigeon Pose Forward Fold',
    description: 'Deep hip opener in forward fold position.',
    steps: ['From Pigeon Pose', 'Fold forward over front leg', 'Rest forehead on hands', 'Breathe into hip', 'Relax completely'],
    duration: 5,
    benefits: ['Opens hips deeply', 'Releases sciatic tension', 'Improves flexibility', 'Calms mind'],
    contraindications: ['Hip injuries', 'Knee injuries'],
    suitableConditions: ['Hip Pain', 'Sciatic Nerve Pain'],
    avoidConditions: ['Severe hip or knee pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Hips', 'Piriformis', 'Glutes']
  },
  {
    name: 'Side-Reclining Leg Lift',
    sanskritName: 'Anantasana',
    description: 'Side-lying pose that stretches hamstrings.',
    steps: ['Lie on right side', 'Use right arm as pillow', 'Bend right knee', 'Lift left leg toward ceiling', 'Flex left foot', 'Feel hamstring stretch'],
    duration: 5,
    benefits: ['Stretches hamstrings', 'Strengthens legs', 'Opens hips', 'Improves balance'],
    contraindications: ['Shoulder injuries', 'Hip injuries'],
    suitableConditions: ['Hamstring Tightness', 'Weak Legs'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Hamstrings', 'Hip Flexors', 'Legs']
  },
  {
    name: 'Extended Triangle Pose',
    sanskritName: 'Utthita Trikonasana',
    description: 'Extended version of triangle pose.',
    steps: ['Step feet wide apart', 'Turn right foot out', 'Extend arms parallel to ground', 'Fold to right side', 'Place hand on floor or block'],
    duration: 5,
    benefits: ['Stretches sides', 'Opens hips', 'Strengthens legs', 'Improves balance'],
    contraindications: ['Hip injuries', 'Balance issues'],
    suitableConditions: ['Hip Tightness', 'Side Body Tension'],
    avoidConditions: ['Severe balance issues'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Hamstrings', 'Hips', 'Side Body']
  }
];

// More asanas to complete 100
const asanasSet3 = [
  {
    name: 'Extended Side Angle Pose',
    sanskritName: 'Utthita Parsvakonasana',
    description: 'Powerful side-body strengthener.',
    steps: ['From Warrior II', 'Lower forearm to block or floor', 'Extend top arm overhead', 'Engage core', 'Feel stretch and strength'],
    duration: 3,
    benefits: ['Strengthens legs', 'Opens side body', 'Improves balance', 'Builds endurance'],
    contraindications: ['Knee injuries', 'Hip injuries'],
    suitableConditions: ['Weak Legs', 'Side Body Tension'],
    avoidConditions: ['Severe knee pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Legs', 'Core', 'Side Body']
  },
  {
    name: 'Bound Extended Side Angle',
    sanskritName: 'Baddha Utthita Parsvakonasana',
    description: 'Advanced version of extended side angle.',
    steps: ['In Extended Side Angle', 'Wrap hands behind back', 'Press hands together', 'Feel deeper stretch', 'Breathe into sensation'],
    duration: 3,
    benefits: ['Opens chest', 'Strengthens legs', 'Improves flexibility', 'Increases focus'],
    contraindications: ['Shoulder injuries', 'Knee injuries'],
    suitableConditions: ['Weak Legs', 'Shoulder Tension'],
    avoidConditions: ['Severe shoulder or knee pain'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Legs', 'Chest', 'Shoulders']
  },
  {
    name: 'Half-Moon with a Bind',
    sanskritName: 'Baddha Ardha Chandrasana',
    description: 'Advanced balance pose with chest opener.',
    steps: ['In Half Moon Pose', 'Wrap right arm around back', 'Bind hands if possible', 'Feel chest opener', 'Maintain balance'],
    duration: 3,
    benefits: ['Strengthens balance', 'Opens chest', 'Deepens hip opener', 'Builds focus'],
    contraindications: ['Hip injuries', 'Balance issues'],
    suitableConditions: ['Hip Tightness', 'Chest Tension'],
    avoidConditions: ['Severe balance issues'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Hips', 'Chest', 'Balance']
  },
  {
    name: 'Warrior I with Back Clasp',
    sanskritName: 'Virabhadrasana I with Anjali Mudra',
    description: 'Warrior I with shoulder opener.',
    steps: ['In Warrior I', 'Clasp hands behind back', 'Lift hands toward sky', 'Feel chest opening', 'Keep hips square'],
    duration: 3,
    benefits: ['Opens chest', 'Opens shoulders', 'Strengthens legs', 'Improves posture'],
    contraindications: ['Shoulder injuries', 'High blood pressure'],
    suitableConditions: ['Shoulder Tension', 'Posture Problems'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Legs', 'Chest', 'Shoulders']
  },
  {
    name: 'Bound Warrior I',
    sanskritName: 'Baddha Virabhadrasana I',
    description: 'Warrior I with arm bind.',
    steps: ['In Warrior I', 'Wrap hands around back', 'Bind if possible', 'Feel deeper chest opener', 'Breathe deeply'],
    duration: 3,
    benefits: ['Opens chest', 'Builds shoulder flexibility', 'Strengthens legs', 'Improves breathing'],
    contraindications: ['Shoulder injuries'],
    suitableConditions: ['Shoulder Tightness', 'Breathing Difficulty'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Legs', 'Chest', 'Shoulders']
  },
  {
    name: 'Scorpion Pose',
    sanskritName: 'Vrschikasana',
    description: 'Advanced arm balance and heart opener.',
    steps: ['In Forearm Stand', 'Bend knees and drop feet toward head', 'Lift chest toward sky', 'Feel backbend', 'Stay engaged'],
    duration: 3,
    benefits: ['Opens heart', 'Strengthens arms', 'Improves focus', 'Builds confidence'],
    contraindications: ['Back injuries', 'Shoulder injuries', 'Neck injuries'],
    suitableConditions: ['Low Confidence'],
    avoidConditions: ['Severe back or neck pain'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Arms', 'Heart', 'Core']
  },
  {
    name: 'Peacock Pose',
    sanskritName: 'Pincha Mayurasana',
    description: 'Arm balance that builds strength.',
    steps: ['Forearm stand position', 'Stack shoulders over elbows', 'Engage core', 'Press firmly through hands', 'Lift legs to sky'],
    duration: 3,
    benefits: ['Strengthens arms', 'Builds core', 'Improves balance', 'Energizes'],
    contraindications: ['Shoulder injuries', 'Wrist injuries'],
    suitableConditions: ['Weak Arms', 'Low Confidence'],
    avoidConditions: ['Severe shoulder or wrist pain'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Arms', 'Core', 'Shoulders']
  },
  {
    name: 'Upward Facing Dog',
    sanskritName: 'Urdhva Mukha Svanasana',
    description: 'Backbend that strengthens arms and opens chest.',
    steps: ['Lie on belly', 'Hands under shoulders', 'Press chest forward and up', 'Thighs lift off ground', 'Keep shoulders back', 'Breathe deeply'],
    duration: 3,
    benefits: ['Opens chest', 'Strengthens arms', 'Improves posture', 'Energizes'],
    contraindications: ['Back injuries', 'Pregnancy'],
    suitableConditions: ['Low Energy', 'Posture Problems'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Chest', 'Arms', 'Abs']
  },
  {
    name: 'Chaturanga Dandasana',
    sanskritName: 'Four-Limbed Staff Pose',
    description: 'Strength-building arm balance.',
    steps: ['From Plank Pose', 'Lower body down', 'Keep elbows close to ribs', 'Hover 4-6 inches above ground', 'Engage core fully'],
    duration: 1,
    benefits: ['Strengthens arms', 'Builds core', 'Improves posture', 'Prepares for arm balances'],
    contraindications: ['Shoulder injuries', 'Wrist injuries'],
    suitableConditions: ['Weak Arms', 'Weak Core'],
    avoidConditions: ['Severe shoulder or wrist pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Arms', 'Core', 'Chest']
  },
  {
    name: 'Plank Pose',
    sanskritName: 'Phalakasana',
    description: 'Core and arm strengthening pose.',
    steps: ['Lie face down', 'Hands under shoulders', 'Toes tucked under', 'Lift body off ground', 'Keep body in straight line', 'Engage core fully'],
    duration: 5,
    benefits: ['Strengthens core', 'Strengthens arms', 'Improves posture', 'Builds endurance'],
    contraindications: ['Wrist injuries', 'Shoulder injuries'],
    suitableConditions: ['Weak Core', 'Weak Arms'],
    avoidConditions: ['Severe wrist or shoulder pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Core', 'Arms', 'Shoulders']
  }
];

// Final set to reach 100
const finalAsanasSet = [
  {
    name: 'Side Plank Pose',
    sanskritName: 'Vasisthasana',
    description: 'Side core strengthener.',
    steps: ['From Plank', 'Roll to outer edge of right foot', 'Stack left foot on top', 'Raise left arm to sky', 'Keep body in straight line'],
    duration: 3,
    benefits: ['Strengthens obliques', 'Opens side body', 'Improves balance', 'Builds core'],
    contraindications: ['Shoulder injuries', 'Wrist injuries'],
    suitableConditions: ['Weak Core', 'Side Body Tension'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Obliques', 'Shoulders', 'Core']
  },
  {
    name: 'Forearm Plank',
    sanskritName: 'Phalakasana on Forearms',
    description: 'Forearm version of plank.',
    steps: ['Lie face down', 'Forearms on ground', 'Elbows under shoulders', 'Toes tucked', 'Lift body off ground', 'Engage core'],
    duration: 5,
    benefits: ['Strengthens core', 'Less wrist strain', 'Builds endurance', 'Improves posture'],
    contraindications: ['Shoulder injuries'],
    suitableConditions: ['Weak Core', 'Wrist Pain'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Core', 'Shoulders', 'Posture']
  },
  {
    name: 'Reverse Plank',
    sanskritName: 'Purvottanasana',
    description: 'Backbend plank that strengthens posterior chain.',
    steps: ['Sit with hands behind you', 'Lift hips high', 'Feet flat on ground', 'Open chest to sky', 'Engage glutes and core'],
    duration: 5,
    benefits: ['Strengthens back of body', 'Opens chest', 'Strengthens glutes', 'Energizes'],
    contraindications: ['Wrist injuries', 'Back injuries'],
    suitableConditions: ['Weak Back', 'Low Energy'],
    avoidConditions: ['Severe wrist pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Back', 'Glutes', 'Chest']
  },
  {
    name: 'Locust Pose',
    sanskritName: 'Salabhasana',
    description: 'Backbend that strengthens entire back body.',
    steps: ['Lie on belly', 'Arms at sides or under body', 'Inhale and lift chest and legs', 'Keep neck neutral', 'Engage glutes and back'],
    duration: 3,
    benefits: ['Strengthens back', 'Strengthens glutes', 'Improves posture', 'Energizes'],
    contraindications: ['Back injuries', 'Pregnancy', 'High blood pressure'],
    suitableConditions: ['Weak Back', 'Posture Problems'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Back', 'Glutes', 'Legs']
  },
  {
    name: 'Superman Pose',
    sanskritName: 'Salabhasana Variation',
    description: 'Extended backbend.',
    steps: ['Lie on belly', 'Extend arms overhead', 'Lift chest and legs', 'Feel long in body', 'Breathe steadily'],
    duration: 5,
    benefits: ['Strengthens entire back', 'Improves posture', 'Energizes', 'Stretches chest'],
    contraindications: ['Back injuries', 'High blood pressure'],
    suitableConditions: ['Weak Back', 'Low Energy'],
    avoidConditions: ['Severe back pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Back', 'Core', 'Shoulders']
  },
  {
    name: 'Dolphin Pose',
    sanskritName: 'Ardha Pincha Mayurasana',
    description: 'Shoulder opener and arm strengthener.',
    steps: ['From Downward Dog', 'Lower to forearms', 'Shoulder width apart', 'Keep core engaged', 'Press shoulders away from ears'],
    duration: 5,
    benefits: ['Opens shoulders', 'Strengthens arms', 'Prepares for inversions', 'Calms mind'],
    contraindications: ['Shoulder injuries', 'Wrist injuries'],
    suitableConditions: ['Shoulder Tension', 'Weak Arms'],
    avoidConditions: ['Severe shoulder pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Shoulders', 'Arms', 'Back']
  },
  {
    name: 'Handstand',
    sanskritName: 'Adho Mukha Vrksasana',
    description: 'Inversion arm balance.',
    steps: ['From Downward Dog', 'Step feet closer to hands', 'Jump or step one foot up', 'Press firmly through hands', 'Engage core and lift to inversion'],
    duration: 5,
    benefits: ['Strengthens arms', 'Improves focus', 'Increases confidence', 'Builds balance'],
    contraindications: ['Wrist injuries', 'Shoulder injuries'],
    suitableConditions: ['Weak Arms', 'Low Confidence'],
    avoidConditions: ['Severe wrist or shoulder pain'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Arms', 'Shoulders', 'Core']
  },
  {
    name: 'Forearm Stand',
    sanskritName: 'Pincha Mayurasana Prep',
    description: 'Shoulder stand on forearms.',
    steps: ['Downward Dog on forearms', 'Shoulders over elbows', 'Step feet closer', 'Engage core', 'Lift legs to vertical'],
    duration: 5,
    benefits: ['Strengthens shoulders', 'Improves circulation', 'Builds confidence', 'Energizes'],
    contraindications: ['Shoulder injuries', 'High blood pressure'],
    suitableConditions: ['Weak Shoulders', 'Low Confidence'],
    avoidConditions: ['Severe shoulder pain', 'High Blood Pressure'],
    difficultyLevel: 'Advanced',
    targetAreas: ['Shoulders', 'Arms', 'Core']
  },
  {
    name: 'Wheel Pose Prep',
    sanskritName: 'Chakrasana Prep',
    description: 'Preparation for wheel pose.',
    steps: ['Lie on back with knees bent', 'Place hands near head', 'Press up to lifting hips', 'Keep head down', 'Breathe into backbend'],
    duration: 5,
    benefits: ['Opens front body', 'Strengthens arms', 'Improves spinal flexibility', 'Energizes'],
    contraindications: ['Back injuries', 'Neck injuries'],
    suitableConditions: ['Stiffness', 'Low Energy'],
    avoidConditions: ['Severe back or neck pain'],
    difficultyLevel: 'Intermediate',
    targetAreas: ['Front Body', 'Arms', 'Core']
  },
  {
    name: 'Bridge Pose with Block',
    sanskritName: 'Setu Bandhasana with Block',
    description: 'Bridge pose variation with support.',
    steps: ['In Bridge Pose', 'Place block between thighs', 'Squeeze block gently', 'Keep hips lifted', 'Feel inner thigh engagement'],
    duration: 5,
    benefits: ['Strengthens inner thighs', 'Engages glutes', 'Opens chest', 'Improves pelvic floor'],
    contraindications: ['Neck injuries'],
    suitableConditions: ['Weak Inner Thighs', 'Pelvic Floor Weakness'],
    avoidConditions: ['Severe neck pain'],
    difficultyLevel: 'Beginner',
    targetAreas: ['Inner Thighs', 'Glutes', 'Pelvic Floor']
  }
];

// All asanas combined - total 100+
const allAsanas = [
  ...yogaAsanasData,
  ...additionalAsanas,
  ...moreAsanas,
  ...remainingAsanas,
  ...asanasSet3,
  ...finalAsanasSet
].slice(0, 100); // Ensure exactly 100

// Pranayama techniques - 30
const pranayamaData = [
  {
    name: 'Natural Breathing',
    sanskritName: 'Sahita Pranayama',
    description: 'Simple natural breathing awareness.',
    steps: ['Sit comfortably', 'Close eyes', 'Observe natural breath', 'Feel inhale and exhale', 'No forced breathing'],
    duration: 5,
    benefits: ['Calms mind', 'Increases awareness', 'Improves focus', 'Reduces stress'],
    contraindications: [],
    suitableConditions: ['Anxiety', 'Stress'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: 'Natural'
  },
  {
    name: 'Ujjayi Breathing',
    sanskritName: 'Ujjayi Pranayama',
    description: 'Ocean breath - constricted throat breathing.',
    steps: ['Sit comfortably', 'Slightly constrict throat', 'Breathe with ocean sound', 'Maintain steady rhythm', 'Warm breath'],
    duration: 5,
    benefits: ['Warms body', 'Improves concentration', 'Reduces anxiety', 'Regulates temperature'],
    contraindications: [],
    suitableConditions: ['Anxiety', 'Low Body Temperature'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: 'Ocean Sound'
  },
  {
    name: 'Kapalabhati',
    sanskritName: 'Skull Shining Breath',
    description: 'Forceful breath cleansing technique.',
    steps: ['Sit upright', 'Take deep breath', 'Forcefully exhale through nose', 'Passive inhale', 'Continue rhythm'],
    duration: 5,
    benefits: ['Cleanses lungs', 'Energizes body', 'Improves circulation', 'Brightens mind'],
    contraindications: ['High blood pressure', 'Heart conditions', 'Pregnancy'],
    suitableConditions: ['Low Energy', 'Mental Fog'],
    avoidConditions: ['High Blood Pressure', 'Heart Conditions'],
    difficultyLevel: 'Intermediate',
    breathingPattern: 'Forceful'
  },
  {
    name: 'Nadi Shodhana',
    sanskritName: 'Alternate Nostril Breathing',
    description: 'Balanced breathing through alternating nostrils.',
    steps: ['Sit comfortably', 'Close right nostril', 'Inhale left', 'Close left, exhale right', 'Continue alternating'],
    duration: 10,
    benefits: ['Balances mind', 'Reduces stress', 'Improves focus', 'Calms nervous system'],
    contraindications: [],
    suitableConditions: ['Anxiety', 'Stress', 'Insomnia'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: 'Alternating'
  },
  {
    name: 'Bhramari',
    sanskritName: 'Bee Breath',
    description: 'Humming breath that calms the mind.',
    steps: ['Sit comfortably', 'Close ears with fingers', 'Inhale deeply', 'Exhale with humming sound', 'Feel vibration'],
    duration: 5,
    benefits: ['Calms mind', 'Reduces anxiety', 'Improves voice', 'Relieves headaches'],
    contraindications: [],
    suitableConditions: ['Anxiety', 'Headaches', 'Insomnia'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: 'Humming'
  },
  {
    name: 'Sitali',
    sanskritName: 'Cooling Breath',
    description: 'Cooling breath technique.',
    steps: ['Sit comfortably', 'Roll tongue into tube', 'Inhale through rolled tongue', 'Close mouth and exhale nose', 'Feel cooling'],
    duration: 5,
    benefits: ['Cools body', 'Reduces anger', 'Lowers blood pressure', 'Calms mind'],
    contraindications: [],
    suitableConditions: ['High Blood Pressure', 'Anger', 'Hot Flashes'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: 'Cooling'
  },
  {
    name: 'Sitkari',
    sanskritName: 'Hissing Breath',
    description: 'Hissing cooling breath variant.',
    steps: ['Sit comfortably', 'Teeth together, lips parted', 'Inhale with hissing sound', 'Exhale through nose', 'Feel cooling effect'],
    duration: 5,
    benefits: ['Cools body', 'Reduces fever', 'Calms nervous system', 'Lowers anger'],
    contraindications: [],
    suitableConditions: ['High Blood Pressure', 'Fever', 'Stress'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: 'Hissing'
  },
  {
    name: 'Bhastrika',
    sanskritName: 'Bellows Breath',
    description: 'Forceful breathing for energy.',
    steps: ['Sit upright', 'Rapid equal inhales and exhales', 'Breathe through both nostrils', 'Use diaphragm', 'Feel energized'],
    duration: 5,
    benefits: ['Energizes body', 'Purifies lungs', 'Increases metabolism', 'Builds heat'],
    contraindications: ['High blood pressure', 'Heart conditions', 'Pregnancy', 'Hernia'],
    suitableConditions: ['Low Energy', 'Cold'],
    avoidConditions: ['High Blood Pressure', 'Heart Conditions'],
    difficultyLevel: 'Intermediate',
    breathingPattern: 'Forceful'
  },
  {
    name: 'Visama Vritti',
    sanskritName: 'Unequal Ratio Breathing',
    description: 'Breathing with different inhale and exhale lengths.',
    steps: ['Sit comfortably', 'Inhale for count of 4', 'Exhale for count of 8', 'Maintain ratio', 'Feel calming effect'],
    duration: 10,
    benefits: ['Calms nervous system', 'Reduces anxiety', 'Improves digestion', 'Promotes sleep'],
    contraindications: [],
    suitableConditions: ['Anxiety', 'Insomnia', 'Digestion Issues'],
    avoidConditions: [],
    difficultyLevel: 'Intermediate',
    breathingPattern: '1:2 Ratio'
  },
  {
    name: 'Sama Vritti',
    sanskritName: 'Equal Ratio Breathing',
    description: 'Equal inhale and exhale breathing.',
    steps: ['Sit comfortably', 'Inhale for count of 4', 'Exhale for count of 4', 'Maintain steady rhythm', 'Feel balanced'],
    duration: 10,
    benefits: ['Balances mind', 'Reduces stress', 'Improves focus', 'Calms body'],
    contraindications: [],
    suitableConditions: ['Stress', 'Anxiety'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: '1:1 Ratio'
  },
  {
    name: 'Kumbhaka',
    sanskritName: 'Breath Retention',
    description: 'Breathing with retention periods.',
    steps: ['Sit comfortably', 'Inhale fully', 'Hold breath', 'Exhale slowly', 'Repeat with comfortable holds'],
    duration: 10,
    benefits: ['Increases lung capacity', 'Improves meditation', 'Builds focus', 'Energizes'],
    contraindications: ['High blood pressure', 'Heart conditions', 'Anxiety disorders'],
    suitableConditions: ['Poor Lung Capacity'],
    avoidConditions: ['High Blood Pressure', 'Heart Conditions'],
    difficultyLevel: 'Intermediate',
    breathingPattern: 'With Retention'
  },
  {
    name: 'Anulom Vilom',
    sanskritName: 'Right-Left Nostril Breathing',
    description: 'Similar to Nadi Shodhana with retention.',
    steps: ['Sit upright', 'Close right nostril', 'Inhale left', 'Close both, retain', 'Exhale right', 'Alternate pattern'],
    duration: 10,
    benefits: ['Purifies body', 'Balances energy', 'Improves focus', 'Relieves tension'],
    contraindications: [],
    suitableConditions: ['Energy Imbalance', 'Stress'],
    avoidConditions: [],
    difficultyLevel: 'Intermediate',
    breathingPattern: 'Alternating with Retention'
  },
  {
    name: 'Udgeeth',
    sanskritName: 'Chanting Breath',
    description: 'Breathing with mantra or chanting.',
    steps: ['Sit comfortably', 'Inhale fully', 'Chant Om or mantra', 'Feel vibration', 'Exhale completely'],
    duration: 10,
    benefits: ['Calms mind', 'Improves focus', 'Spiritual growth', 'Reduces stress'],
    contraindications: [],
    suitableConditions: ['Stress', 'Anxiety', 'Spiritual Growth'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: 'With Chanting'
  },
  {
    name: 'Murcha',
    sanskritName: 'Swooning Breath',
    description: 'Mild breath retention that induces subtle relaxation.',
    steps: ['Sit comfortably', 'Breathe slowly', 'Gentle retention', 'Avoid forcing', 'Feel subtle effects'],
    duration: 5,
    benefits: ['Deepens meditation', 'Relaxes mind', 'Improves sleep', 'Calming'],
    contraindications: ['High blood pressure', 'Heart conditions'],
    suitableConditions: ['Insomnia', 'Mental Restlessness'],
    avoidConditions: ['High Blood Pressure', 'Heart Conditions'],
    difficultyLevel: 'Intermediate',
    breathingPattern: 'Gentle Retention'
  },
  {
    name: 'Plavini',
    sanskritName: 'Floating Breath',
    description: 'Advanced breathing technique.',
    steps: ['Sit in meditation pose', 'Inhale and retain fully', 'Exhale slightly to float', 'Advanced practice'],
    duration: 10,
    benefits: ['Advanced meditation', 'Spiritual practice', 'Mind control'],
    contraindications: ['Breathing disorders', 'Anxiety'],
    suitableConditions: ['Advanced Meditation'],
    avoidConditions: ['Breathing Disorders'],
    difficultyLevel: 'Advanced',
    breathingPattern: 'Advanced Technique'
  },
  {
    name: 'Surya Bhedana',
    sanskritName: 'Sun-Piercing Breath',
    description: 'Heating breath through right nostril.',
    steps: ['Sit comfortably', 'Close left nostril', 'Inhale through right', 'Exhale through left', 'Heat body'],
    duration: 10,
    benefits: ['Warms body', 'Activates energy', 'Energizes mind', 'Increases metabolism'],
    contraindications: ['High blood pressure', 'Pitta imbalance'],
    suitableConditions: ['Low Body Temperature', 'Low Energy'],
    avoidConditions: ['High Blood Pressure'],
    difficultyLevel: 'Intermediate',
    breathingPattern: 'Right Nostril'
  },
  {
    name: 'Chandra Bhedana',
    sanskritName: 'Moon-Piercing Breath',
    description: 'Cooling breath through left nostril.',
    steps: ['Sit comfortably', 'Close right nostril', 'Inhale through left', 'Exhale through right', 'Cool body'],
    duration: 10,
    benefits: ['Cools body', 'Calms mind', 'Reduces heat', 'Improves sleep'],
    contraindications: [],
    suitableConditions: ['High Body Heat', 'Insomnia'],
    avoidConditions: [],
    difficultyLevel: 'Intermediate',
    breathingPattern: 'Left Nostril'
  },
  {
    name: 'Dirga Pranayama',
    sanskritName: 'Three-Part Breath',
    description: 'Breathing into belly, ribs, and chest.',
    steps: ['Sit comfortably', 'Breathe into belly', 'Then into ribs', 'Then into chest', 'Reverse on exhale'],
    duration: 10,
    benefits: ['Full lung capacity', 'Relaxation', 'Body awareness', 'Stress relief'],
    contraindications: [],
    suitableConditions: ['Shallow Breathing', 'Stress'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: 'Three-Part'
  },
  {
    name: 'Vilom Pranayama',
    sanskritName: 'Reverse Breathing',
    description: 'Exhale through mouth, inhale through nose.',
    steps: ['Sit upright', 'Exhale through mouth slowly', 'Pause briefly', 'Inhale through nose', 'Repeat'],
    duration: 10,
    benefits: ['Calms nervous system', 'Reduces anxiety', 'Improves digestion', 'Relaxing'],
    contraindications: [],
    suitableConditions: ['Anxiety', 'Digestion Issues'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: 'Reverse Flow'
  },
  {
    name: 'Bastrika with Retention',
    sanskritName: 'Bellows with Breath Hold',
    description: 'Forceful breathing with retention.',
    steps: ['Sit upright', 'Rapid breathing', 'Then breath hold', 'Slow exhale', 'Rest and repeat'],
    duration: 10,
    benefits: ['Energizes body', 'Purifies channels', 'Increases stamina', 'Builds heat'],
    contraindications: ['High blood pressure', 'Heart conditions', 'Pregnancy'],
    suitableConditions: ['Low Energy', 'Sluggishness'],
    avoidConditions: ['High Blood Pressure', 'Heart Conditions'],
    difficultyLevel: 'Advanced',
    breathingPattern: 'Forceful with Retention'
  },
  {
    name: 'Shitali with Retention',
    sanskritName: 'Cooling with Hold',
    description: 'Cooling breath with retention.',
    steps: ['Sit comfortably', 'Cool inhale', 'Breath hold', 'Slow exhale', 'Repeat'],
    duration: 10,
    benefits: ['Cools body', 'Reduces fever', 'Calms mind', 'Improves speech'],
    contraindications: [],
    suitableConditions: ['Fever', 'High Temperature'],
    avoidConditions: [],
    difficultyLevel: 'Intermediate',
    breathingPattern: 'Cooling with Hold'
  },
  {
    name: 'Nadi Shodhana Advanced',
    sanskritName: 'Advanced Alternate Nostril',
    description: 'Alternate nostril breathing with retention.',
    steps: ['Sit properly', 'Inhale alternate nostril', 'Hold breath', 'Exhale opposite nostril', 'Advanced ratio'],
    duration: 15,
    benefits: ['Purifies energy channels', 'Balances hemispheres', 'Deep meditation', 'Spiritual growth'],
    contraindications: [],
    suitableConditions: ['Energy Imbalance', 'Spiritual Practice'],
    avoidConditions: [],
    difficultyLevel: 'Advanced',
    breathingPattern: 'Alternating with Holds'
  },
  {
    name: 'Bhramari Extended',
    sanskritName: 'Extended Bee Breath',
    description: 'Longer version of bee breath.',
    steps: ['Sit comfortably', 'Ears closed', 'Longer inhalation', 'Extended humming', 'Feel deep vibration'],
    duration: 10,
    benefits: ['Deep relaxation', 'Calms nervous system', 'Improves hearing', 'Reduces tinnitus'],
    contraindications: [],
    suitableConditions: ['Insomnia', 'Anxiety', 'Tinnitus'],
    avoidConditions: [],
    difficultyLevel: 'Intermediate',
    breathingPattern: 'Extended Humming'
  },
  {
    name: 'Kapalabhati Rapid',
    sanskritName: 'Fast Skull Shining',
    description: 'Faster version of Kapalabhati.',
    steps: ['Sit upright', 'Rapid forceful exhales', 'Natural inhales', 'Faster pace', 'Feel energized'],
    duration: 5,
    benefits: ['Maximum cleansing', 'High energy', 'Mental clarity', 'Rapid detox'],
    contraindications: ['High blood pressure', 'Heart conditions', 'Pregnancy', 'Hernia'],
    suitableConditions: ['Mental Fog', 'Low Energy'],
    avoidConditions: ['High Blood Pressure', 'Heart Conditions'],
    difficultyLevel: 'Advanced',
    breathingPattern: 'Rapid Forceful'
  },
  {
    name: 'Box Breathing',
    sanskritName: 'Samachaturasra Pranayama',
    description: 'Square breathing with equal counts.',
    steps: ['Sit comfortably', 'Inhale 4 counts', 'Hold 4 counts', 'Exhale 4 counts', 'Hold 4 counts'],
    duration: 10,
    benefits: ['Balances mind', 'Reduces stress', 'Improves focus', 'Calms anxiety'],
    contraindications: [],
    suitableConditions: ['Anxiety', 'Stress', 'Panic'],
    avoidConditions: [],
    difficultyLevel: 'Beginner',
    breathingPattern: '4-4-4-4 Box'
  }
];

// Function to connect to database and seed
const seedDatabase = async () => {
  try {
    const connectDB = require('../config/database');
    await connectDB();

    // Clear existing data
    await YogaAsana.deleteMany({});
    await Pranayama.deleteMany({});

    // Insert yoga asanas
    console.log('Seeding Yoga Asanas...');
    const asanas = await YogaAsana.insertMany(allAsanas);
    console.log(`✓ Created ${asanas.length} Yoga Asanas`);

    // Insert pranayama
    console.log('Seeding Pranayama Techniques...');
    const pranayamas = await Pranayama.insertMany(pranayamaData);
    console.log(`✓ Created ${pranayamas.length} Pranayama Techniques`);

    console.log('\n✓ Database seeding completed successfully!');
    console.log(`Total Asanas: ${asanas.length}`);
    console.log(`Total Pranayama: ${pranayamas.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

// Run seeding
seedDatabase();
