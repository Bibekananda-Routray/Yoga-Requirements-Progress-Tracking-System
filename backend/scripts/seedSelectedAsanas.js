require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/database');
const YogaAsana = require('../models/YogaAsana');

const asanas = [
  {
    name: 'ताड़ासन',
    sanskritName: 'Mountain Pose',
    description: 'Stand straight with feet slightly apart. Interlock your fingers, turn palms upward, and stretch your whole body upward.',
    procedure: 'Stand straight with feet slightly apart. Interlock your fingers, turn palms upward, inhale, and raise your arms. Raise your heels and balance on your toes while stretching your whole body upward.',
    suitableConditions: ['Improve posture', 'Balance', 'Core strength', 'Children height growth'],
    avoidConditions: ['Severe vertigo', 'Headaches', 'Insomnia', 'Low blood pressure', 'Knee or ankle injuries'],
    benefits: ['Improves posture','Strengthens thighs and ankles','Tones the abdomen','Enhances body awareness'],
    videoUrl: 'https://www.youtube.com/watch?v=jcIJFpjP0Mw',
    imageUrl: 'https://via.placeholder.com/800x450?text=ताड़ासन'
  },
  {
    name: 'त्रिजक ताड़ासन',
    sanskritName: 'Swaying Palm Tree Pose / Triyak Tadasana',
    description: 'Stand with feet wide apart, raise interlocked arms, and gently sway your torso from side to side.',
    procedure: 'Stand in Tadasana with feet wide apart. Inhale and raise your arms up with interlocked fingers. Exhale and gently bend your torso laterally to the right side, then return to center and repeat on the left side.',
    suitableConditions: ['Spinal flexibility','Lateral ribcage stretch'],
    avoidConditions: ['Severe disc herniation','Severe back injuries','Hernias','Acute abdominal issues'],
    benefits: ['Stretches sides of the body','Cleanses digestive tract','Improves posture','Increases flexibility'],
    videoUrl: 'https://www.youtube.com/results?search_query=triyak+tadasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=त्रिजक+ताड़ासन'
  },
  {
    name: 'वृक्षासन',
    sanskritName: 'Tree Pose',
    description: 'Balance on one leg while placing the other foot high on the inner thigh, promoting stability and focus.',
    procedure: 'Stand straight. Shift weight to the left leg, bend the right knee, and place the right sole high up on the inner left thigh. Bring hands into a prayer position or extend them overhead. Hold and repeat on the other side.',
    suitableConditions: ['Mental concentration','Neuromotor coordination','Lower body balance'],
    avoidConditions: ['Insomnia','Migraines','High/low blood pressure','Knee injuries'],
    benefits: ['Strengthens legs','Opens hips','Enhances balance','Builds concentration'],
    videoUrl: 'https://www.youtube.com/results?search_query=vrikshasana+tree+pose',
    imageUrl: 'https://via.placeholder.com/800x450?text=वृक्षासन'
  },

  {
    name: 'पदहस्तासन',
    sanskritName: 'Standing Forward Bend / Padahastasana',
    description: 'Bend forward from the hips to stretch the entire back body and improve flexibility.',
    procedure: 'Stand straight, inhale and raise your arms. Exhale completely while bending forward from the hips, keeping the spine long. Try to place your palms beside your feet or touch your toes, bringing your forehead towards the knees.',
    suitableConditions: ['Loosen hamstrings','Increase lower back flexibility'],
    avoidConditions: ['Slipped disc','Sciatica','Severe back pain','Heart conditions','High blood pressure'],
    benefits: ['Stretches hamstrings','Tones abdominal organs','Improves digestion','Boosts blood circulation to brain'],
    videoUrl: 'https://www.youtube.com/results?search_query=padahastasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=पदहस्तासन'
  },
  {
    name: 'नटराज आसन',
    sanskritName: 'King Dancer Pose / Natarajasana',
    description: 'A graceful balancing pose that stretches the front body and strengthens the standing leg.',
    procedure: 'Stand straight, shift weight to the right foot. Bend the left knee backward, hold the left ankle with the left hand, and kick the leg upward and backward while extending the right arm forward for balance.',
    suitableConditions: ['Advanced balance','Back expansion'],
    avoidConditions: ['Severe knee/ankle/hip injuries','Vertigo','Carpal tunnel syndrome'],
    benefits: ['Develops balance','Opens chest and shoulders','Stretches hamstrings','Strengthens nervous system'],
    videoUrl: 'https://www.youtube.com/results?search_query=natarajasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=नटराज+आसन'
  },
  {
    name: 'त्रिकोणासन',
    sanskritName: 'Triangle Pose',
    description: 'A foundational standing pose that stretches the entire side body and strengthens the legs.',
    procedure: 'Stand with feet wide apart. Turn the right foot outward. Inhale and extend your arms sideways. Exhale and bend horizontally to the right, sliding the right hand down towards the ankle while the left arm points straight up.',
    suitableConditions: ['Reduce side abdominal fat','Improve leg stability'],
    avoidConditions: ['Severe back/neck pain','Migraines','Low blood pressure','Diarrhoea'],
    benefits: ['Strengthens legs and core','Stretches hips and spine','Stimulates digestion','Relieves stress'],
    videoUrl: 'https://www.youtube.com/results?search_query=trikonasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=त्रिकोणासन'
  },
  {
    name: 'कोणासन',
    sanskritName: 'Angle Pose / Konasana',
    description: 'Bend sideways with one arm overhead to tone the sides of the body and improve spinal flexibility.',
    procedure: 'Stand with feet slightly apart. Raise one arm up overhead while keeping it close to the ear, inhale, and then exhale as you bend sideways towards the opposite side, sliding the other hand down your thigh.',
    suitableConditions: ['Tone obliques','Relieve spinal stiffness'],
    avoidConditions: ['Severe cervical spondylitis','Severe spinal conditions'],
    benefits: ['Improves spinal flexibility','Tones lateral abdomen','Expands the lungs'],
    videoUrl: 'https://www.youtube.com/results?search_query=konasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=कोणासन'
  },
  {
    name: 'अर्ध चंद्रासन',
    sanskritName: 'Half Moon Pose',
    description: 'An advanced balancing pose that strengthens the legs and opens the hips.',
    procedure: 'From a standing wide stance, bend to one side, placing your hand on the floor a foot ahead of your foot, while lifting the back leg parallel to the floor and stretching the upper arm vertically toward the sky.',
    suitableConditions: ['Advanced balancing','Hip opening'],
    avoidConditions: ['Headaches','Low blood pressure','Insomnia','Diarrhea'],
    benefits: ['Strengthens abdomen, ankles, thighs','Improves coordination and balance'],
    videoUrl: 'https://www.youtube.com/results?search_query=ardha+chandrasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=अर्ध+चंद्रासन'
  },
  {
    name: 'पद्मासन',
    sanskritName: 'Lotus Pose',
    description: 'The classic seated pose for meditation and deep breathing, promoting calm and stability.',
    procedure: 'Sit on the floor with legs extended. Bend the right knee and place the foot on the left thigh close to the groin, then bend the left knee and place the foot high on the right thigh. Keep spine erect and rest hands on knees.',
    suitableConditions: ['Meditation','Improve hip mobility'],
    avoidConditions: ['Chronic knee injuries','Ankle strain','Severe sciatica'],
    benefits: ['Calms the brain','Stimulates spine/pelvis','Preserves physical energy','Ideal for deep breathing'],
    videoUrl: 'https://www.youtube.com/results?search_query=padmasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=पद्मासन'
  },
  {
    name: 'उथीड पद्मासन',
    sanskritName: 'Utthita Padmasana / Elevated Lotus Pose',
    description: 'An advanced arm balance pose requiring significant core and shoulder strength.',
    procedure: 'Sit in the full Lotus Pose (Padmasana). Place your palms flat on the floor beside your hips. Inhale deeply, engage your core, and lift your entire body off the floor, balancing completely on your hands.',
    suitableConditions: ['Strong wrists and shoulders','Core strength'],
    avoidConditions: ['Wrist injuries','Shoulder dislocations','Hernias','Weak abdominal walls'],
    benefits: ['Strengthens arms, wrists, shoulders','Heavily contracts deep core'],
    videoUrl: 'https://www.youtube.com/results?search_query=utthita+padmasana',
    imageUrl: 'https://via.placeholder.com/800x450?text=उथीड+पद्मासन'
  },
  {
    name: 'पश्चिमोत्तानासन',
    sanskritName: 'Seated Forward Bend / Paschimottanasana',
    description: 'A deep stretching pose that targets the entire back body and promotes digestion.',
    procedure: 'Sit with legs stretched straight ahead. Inhale, stretch your arms upward, and exhale as you fold forward from the groin. Reach out to hold your toes, keeping your knees straight and lowering your forehead toward your shins.',
    suitableConditions: ['Stretch back body','Calm anxieties','Target abdominal obesity'],
    avoidConditions: ['Pregnant women','Slipped disc','Sciatica','Acute abdominal inflammation'],
    benefits: ['Massages pelvic organs','Reduces belly fat','Stretches spine and hamstrings','Relieves anxiety/headaches'],
    videoUrl: 'https://www.youtube.com/results?search_query=paschimottanasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=पश्चिमोत्तानासन'
  },
  {
    name: 'वज्रासन',
    sanskritName: 'Thunderbolt Pose',
    description: 'A grounding seated pose ideal for meditation and best practiced after meals to aid digestion.',
    procedure: 'Kneel on the floor, bringing your big toes together and pointing them backward. Sit back on your heels with your buttocks resting on the inside curve of your feet. Keep your palms on your knees and head straight.',
    suitableConditions: ['After meals to aid digestion','Grounding'],
    avoidConditions: ['Severe knee pain','Joint injuries','Severe osteoarthritis'],
    benefits: ['Alleviates constipation','Boosts digestion','Relaxes spinal nerves'],
    videoUrl: 'https://www.youtube.com/results?search_query=vajrasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=वज्रासन'
  },
  {
    name: 'अर्ध उष्ट्रासन',
    sanskritName: 'Half Camel Pose',
    description: 'A gentle backbend that prepares the body for deeper poses and improves spinal flexibility.',
    procedure: 'Kneel down on your knees, keeping them hip-width apart. Place your hands on your lower back with fingers pointing down. Inhale, roll your shoulders back, and lean backward slightly while pushing your hips forward.',
    suitableConditions: ['Beginners preparing for backbends','Improve respiratory intake'],
    avoidConditions: ['Severe neck or lower back injury','Severe vertigo','Hernia'],
    benefits: ['Tones spinal nerves','Gently stretches thoracic region','Improves spinal flexibility'],
    videoUrl: 'https://www.youtube.com/results?search_query=ardha+ustrasana',
    imageUrl: 'https://via.placeholder.com/800x450?text=अर्ध+उष्ट्रासन'
  },
  {
    name: 'उष्ट्रासन',
    sanskritName: 'Camel Pose',
    description: 'A deep backbend that opens the front body, chest, and throat while improving posture.',
    procedure: 'Kneel on the floor with knees hip-width apart. Arch backward slowly, and reach down to hold your right heel with your right hand and your left heel with your left hand. Push your hips forward and tilt your head gently back.',
    suitableConditions: ['Rounded shoulders','Mild back stiffness','Respiratory/asthmatic problems'],
    avoidConditions: ['High/low blood pressure','Migraines','Insomnia','Severe lumbar injuries'],
    benefits: ['Opens front body','Stretches thoracic region','Aids digestion','Improves posture'],
    videoUrl: 'https://www.youtube.com/results?search_query=ustrasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=उष्ट्रासन'
  },
  {
    name: 'शशकासन',
    sanskritName: 'Hare Pose / Shashankasana',
    description: 'A calming pose that releases stress and gently stretches the back and shoulders.',
    procedure: 'Sit in Vajrasana. Inhale and raise both arms up. Exhale fully while bending forward from the waist, stretching your hands forward and placing your forehead and palms flat on the floor.',
    suitableConditions: ['High stress','Anxiety','Lower back soreness'],
    avoidConditions: ['Severe vertigo','Knee injuries','Slipped disc','High blood pressure'],
    benefits: ['Releases stress','Calms CNS','Gently stretches back','Balances emotions'],
    videoUrl: 'https://www.youtube.com/results?search_query=shashankasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=शशकासन'
  },
  {
    name: 'गोमुखासन',
    sanskritName: 'Cow Face Pose',
    description: 'A powerful shoulder and hip opener that stretches multiple muscle groups.',
    procedure: 'Sit with legs extended. Cross your left leg over the right, stacking knees on top of each other. Bring your right arm over the shoulder and your left arm behind the back, interlocking fingers behind the shoulder blades.',
    suitableConditions: ['Tight shoulders','Poor posture','Desk routines'],
    avoidConditions: ['Acute shoulder, knee, or hip injuries'],
    benefits: ['Opens shoulder joints','Stretches chest muscles','Treats sciatica','Aids kidney stimulation'],
    videoUrl: 'https://www.youtube.com/results?search_query=gomukhasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=गोमुखासन'
  },
  {
    name: 'अर्ध हलासन',
    sanskritName: 'Half Plow Pose',
    description: 'A core-strengthening pose that targets the lower abdomen and improves digestion.',
    procedure: 'Lie flat on your back with arms close to the sides. Inhale deeply, and using your abdominal muscles, raise both legs up to a 90-degree angle without bending the knees. Hold the position with steady breathing.',
    suitableConditions: ['Lower abdominal strength','Reduce pelvic fat'],
    avoidConditions: ['Severe lumbar pain','High blood pressure','Abdominal injuries','During menstruation'],
    benefits: ['Strengthens stomach muscles','Improves digestion','Tones lower back'],
    videoUrl: 'https://www.youtube.com/results?search_query=ardha+halasana',
    imageUrl: 'https://via.placeholder.com/800x450?text=अर्ध+हलासन'
  },
  {
    name: 'सर्वांगासन',
    sanskritName: 'Shoulder Stand',
    description: 'The queen of asanas that rejuvenates the entire body by reversing blood flow.',
    procedure: 'Lie on your back. Inhale and raise your legs, hips, and lower back off the floor, supporting your mid-back with your palms. Keep your legs straight pointing toward the sky, resting your weight on your shoulders and upper arms.',
    suitableConditions: ['Thyroid regulation','Metabolic restoration'],
    avoidConditions: ['High blood pressure','Heart ailments','Neck injuries','During menstruation'],
    benefits: ['Regulates thyroid','Improves blood flow to brain','Prevents hair loss','Relieves varicose veins'],
    videoUrl: 'https://www.youtube.com/results?search_query=sarvangasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=सर्वांगासन'
  },
  {
    name: 'हलासन',
    sanskritName: 'Plow Pose',
    description: 'An advanced inversion that deeply stretches the spine and activates internal organs.',
    procedure: 'From the Shoulder Stand position, slowly exhale and lower your legs over your head until your toes touch the floor behind you. Keep your legs fully straight and interlock your fingers on the mat.',
    suitableConditions: ['Advanced spinal stretch','Rejuvenate internal glands'],
    avoidConditions: ['Slipped disc','Cervical problems','High blood pressure','Liver/spleen enlargements'],
    benefits: ['Stretches spine','Stimulates thyroid','Activates liver','Relieves constipation'],
    videoUrl: 'https://www.youtube.com/results?search_query=halasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=हलासन'
  },
  {
    name: 'सेतुबंध आसन',
    sanskritName: 'Bridge Pose / Setu Bandhasana',
    description: 'A gentle backbend that strengthens the back and legs while opening the chest.',
    procedure: 'Lie flat on your back, bend your knees, and place your feet flat on the floor close to your hips. Inhale and lift your pelvis and chest upward, keeping your shoulders and feet anchored on the mat. Hold ankles if possible.',
    suitableConditions: ['Relieve back strain','Improve thyroid','Build glute strength'],
    avoidConditions: ['Acute neck, shoulder, or spinal injuries'],
    benefits: ['Strengthens back','Relieves mild backaches','Stretches chest','Controls blood pressure'],
    videoUrl: 'https://www.youtube.com/results?search_query=setubandhasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=सेतुबंध+आसन'
  },
  {
    name: 'पवनमुक्तासन',
    sanskritName: 'Wind Relieving Pose',
    description: 'A therapeutic pose that releases digestive gases and relieves lower back tension.',
    procedure: 'Lie on your back, bend both knees and pull them up to your chest. Wrap your arms around your shins. Inhale, and as you exhale, lift your head and shoulders to touch your nose or chin to your knees.',
    suitableConditions: ['Gas, bloating, indigestion'],
    avoidConditions: ['Severe back injuries','Sciatica','Hernias','Pregnancy'],
    benefits: ['Releases trapped intestinal gases','Enhances digestion','Relieves lower back tension','Trims abdominal fat'],
    videoUrl: 'https://www.youtube.com/results?search_query=pawanmuktasana+yoga',
    imageUrl: 'https://via.placeholder.com/800x450?text=पवनमुक्तासन'
  },
  {
    name: 'पदअंगुष्ठा नाशाश्वसन',
    sanskritName: 'Big Toe Gas Relieving Variation',
    description: 'A hamstring and hip opener that also relieves abdominal bloating.',
    procedure: 'While lying on your back, bend one knee toward the chest, catch the big toe with your fingers, and lift your upper body up to bring your nose close to the toe/knee while extending the other leg straight.',
    suitableConditions: ['Stretch hamstrings','Relieve lower abdominal gas'],
    avoidConditions: ['Severe cervical pain','Knee arthritis','Severe lumbar issues'],
    benefits: ['Enhances leg flexibility','Balances digestion','Coordinates core and neck muscles'],
    videoUrl: 'https://www.youtube.com/results?search_query=padasan+yoga+variations',
    imageUrl: 'https://via.placeholder.com/800x450?text=पदअंगुष्ठा'
  },
  {
    name: 'शवासन',
    sanskritName: 'Corpse Pose / Shavasana',
    description: 'The final relaxation pose performed at the end of every yoga practice to integrate benefits.',
    procedure: 'Lie flat on your back with feet spread comfortably apart and arms relaxed at your sides, palms facing upward. Close your eyes, loosen all your muscles, and observe your breath without moving.',
    suitableConditions: ['Everyone at the end of practice'],
    avoidConditions: ['Severe back discomfort (keep knees bent)'],
    benefits: ['Drops blood pressure','Relaxes CNS','Repairs cells','Reduces fatigue'],
    videoUrl: 'https://www.youtube.com/results?search_query=shavasana+corpse+pose',
    imageUrl: 'https://via.placeholder.com/800x450?text=शवासन'
  }
];

const replaceAsanas = async () => {
  await connectDB();
  try {
    // DELETE all old asanas first, then insert ONLY these 23
    await YogaAsana.deleteMany({});
    console.log('Deleted all old asanas.');
    
    const created = await YogaAsana.insertMany(asanas);
    console.log(`Inserted ${created.length} asanas.`);
  } catch (err) {
    console.error('Seeding error:', err.message);
  } finally {
    process.exit(0);
  }
};

replaceAsanas();
