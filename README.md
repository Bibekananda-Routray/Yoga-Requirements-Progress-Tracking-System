# Yoga Requirements & Progress Tracking System

A comprehensive MERN stack web application that provides personalized yoga recommendations based on user health profiles and tracks progress over time.

## 🎯 Features

### User Authentication
- ✅ User Registration and Login
- ✅ JWT Authentication
- ✅ Google OAuth Integration (Placeholder)
- ✅ Protected Routes
- ✅ Profile Management

### Health Management
- ✅ Comprehensive Health Profile
  - Age, Gender, Height, Weight
  - Blood Pressure Monitoring
  - Sugar Level Tracking
  - Auto-calculated BMI
- ✅ Health Conditions Management
  - Joint Problems (Knee Pain, Arthritis, Back Pain, Neck Pain, Frozen Shoulder)
  - Mental Health (Anxiety, Stress, Depression, Insomnia)
  - Muscular Problems (Weakness, Stiffness, Mobility Issues)
  - Lifestyle Problems (Obesity, Diabetes, Hypertension)
  - Digestive Problems (Acidity, Constipation)
  - Respiratory Problems (Asthma, Breathing Difficulty)

### AI-Powered Recommendations
- ✅ Intelligent Yoga Recommendation Engine
  - Based on age, BMI, health conditions, blood pressure, sugar level
  - Excludes unsafe practices automatically
- ✅ 100+ Yoga Asanas with Complete Information
  - Name, Sanskrit Name, Description
  - Step-by-step instructions
  - Benefits and precautions
  - Difficulty levels (Beginner, Intermediate, Advanced)
  - Video and image URLs
  - Target areas
- ✅ 30 Pranayama Techniques
  - Comprehensive breathing techniques
  - Detailed instructions
  - Benefits and contraindications
  - Breathing patterns

### Progress Tracking
- ✅ Daily Progress Logging
  - Weight tracking
  - Blood pressure monitoring
  - Sugar level tracking
  - Mood and energy levels
  - Sleep hours
  - Yoga practice minutes
  - Personal notes

### Analytics & Visualization
- ✅ Beautiful Charts using Recharts
  - Weight trend analysis
  - Blood pressure trends
  - Sugar level trends
  - Mood tracking
  - Energy level visualization
  - Sleep pattern analysis
  - Weekly and monthly progress

### Dashboard
- ✅ Personalized wellness dashboard
- ✅ Health profile summary
- ✅ Current recommendations
- ✅ Progress statistics
- ✅ Quick access to all features

### Yoga Library
- ✅ Searchable yoga database
- ✅ Filter by difficulty level
- ✅ Pagination support
- ✅ Detailed practice information
- ✅ Video tutorials embedded

### User Interface
- ✅ Modern Wellness Theme
  - Nature-inspired colors (Teal #0F766E, Secondary Teal #14B8A6, Accent Lime #84CC16)
  - Glassmorphism cards
  - Smooth animations with Framer Motion
  - Responsive design
  - Mobile-friendly
  - Dark mode support
  - Light mode support

### Security
- ✅ Password Hashing with bcryptjs
- ✅ JWT Token Authentication
- ✅ Helmet.js for security headers
- ✅ Rate Limiting
- ✅ Input Validation
- ✅ XSS Protection

## 📁 Project Structure

```
YogaRequirements/
│
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── healthController.js
│   │   ├── yogaController.js
│   │   └── progressController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── HealthProfile.js
│   │   ├── HealthCondition.js
│   │   ├── YogaAsana.js
│   │   ├── Pranayama.js
│   │   └── ProgressRecord.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── healthRoutes.js
│   │   ├── yogaRoutes.js
│   │   └── progressRoutes.js
│   ├── seeds/
│   │   └── seedDatabase.js
│   ├── utils/
│   │   └── errorHandler.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   ├── contexts/
│   │   │   ├── AuthContext.js
│   │   │   └── ThemeContext.js
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── useTheme.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── HealthProfile.js
│   │   │   ├── YogaLibrary.js
│   │   │   └── ProgressTracker.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .env.example
│
├── README.md
└── .env.example
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in .env**
   ```
   MONGO_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/yoga-requirements
   JWT_SECRET=your_super_secret_jwt_key_change_this
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=your_google_oauth_id
   GOOGLE_CLIENT_SECRET=your_google_oauth_secret
   ```

5. **Seed the database**
   ```bash
   npm run seed
   ```
   This will populate the database with:
   - 100 Yoga Asanas
   - 30 Pranayama Techniques

6. **Start the server**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in .env**
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. **Start the development server**
   ```bash
   npm start
   ```
   Application will open at `http://localhost:3000`

## 📊 Database Models

### User
- name (String, required)
- email (String, unique, required)
- password (String, hashed)
- profilePhoto (String)
- googleId (String, unique)
- role (String: 'user' or 'admin')
- isVerified (Boolean)
- timestamps

### HealthProfile
- userId (ObjectId, ref: User)
- age (Number)
- gender (String: Male/Female/Other)
- height (Number, in cm)
- weight (Number, in kg)
- bloodPressure (Object: systolic, diastolic)
- sugarLevel (Number)
- bmi (Number, auto-calculated)
- healthConditions (Array of ObjectIds)
- timestamps

### HealthCondition
- userId (ObjectId, ref: User)
- category (String)
- condition (String)
- severity (String: Mild/Moderate/Severe)
- startDate (Date)
- notes (String)
- timestamp

### YogaAsana
- name (String, unique, required)
- sanskritName (String)
- description (String)
- steps (Array of Strings)
- duration (Number, in minutes)
- benefits (Array of Strings)
- contraindications (Array of Strings)
- suitableConditions (Array of Strings)
- avoidConditions (Array of Strings)
- difficultyLevel (String: Beginner/Intermediate/Advanced)
- imageUrl (String)
- videoUrl (String)
- targetAreas (Array of Strings)
- timestamp

### Pranayama
- name (String, unique, required)
- sanskritName (String)
- description (String)
- steps (Array of Strings)
- duration (Number, in minutes)
- benefits (Array of Strings)
- contraindications (Array of Strings)
- suitableConditions (Array of Strings)
- avoidConditions (Array of Strings)
- difficultyLevel (String: Beginner/Intermediate/Advanced)
- imageUrl (String)
- videoUrl (String)
- breathingPattern (String)
- timestamp

### ProgressRecord
- userId (ObjectId, ref: User)
- date (Date)
- weight (Number)
- bloodPressure (Object: systolic, diastolic)
- sugarLevel (Number)
- mood (String: Very Happy/Happy/Neutral/Sad/Very Sad)
- energyLevel (Number: 1-10)
- sleepHours (Number)
- yogaMinutes (Number)
- notes (String)
- timestamp

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/google` - Google OAuth authentication
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Health Management
- `POST /api/health/profile` - Create health profile
- `GET /api/health/profile` - Get health profile
- `PUT /api/health/profile` - Update health profile
- `POST /api/health/conditions` - Add health condition
- `GET /api/health/conditions` - Get all conditions
- `DELETE /api/health/conditions/:id` - Delete condition

### Yoga Recommendations
- `GET /api/yoga/recommendations` - Get personalized recommendations
- `GET /api/yoga/asanas` - Get all asanas with pagination and filtering
- `GET /api/yoga/asanas/:id` - Get asana details
- `GET /api/yoga/pranayama` - Get all pranayama with pagination and filtering
- `GET /api/yoga/pranayama/:id` - Get pranayama details

### Progress Tracking
- `POST /api/progress/records` - Log daily progress
- `GET /api/progress/records` - Get progress records
- `GET /api/progress/analytics` - Get analytics data
- `PUT /api/progress/records/:id` - Update record
- `DELETE /api/progress/records/:id` - Delete record

## 🎨 Technology Stack

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Chart library
- **Axios** - HTTP client
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security middleware
- **express-rate-limit** - Rate limiting

## 🔒 Security Features

- ✅ Password hashing using bcryptjs
- ✅ JWT token-based authentication
- ✅ Helmet.js for security headers
- ✅ Rate limiting to prevent abuse
- ✅ Input validation on all routes
- ✅ CORS protection
- ✅ XSS protection
- ✅ MongoDB injection prevention via Mongoose

## 🚢 Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables
2. Deploy from git repository
3. Database will be MongoDB Atlas

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `build` folder
3. Set environment variables in deployment platform

## 📈 Analytics Features

- Weight trend analysis
- Blood pressure monitoring
- Sugar level tracking
- Mood patterns
- Energy level visualization
- Sleep quality analysis
- Weekly and monthly progress reports

## 🎓 Yoga Database

The system comes with a comprehensive yoga database including:
- **100 Yoga Asanas** across all difficulty levels
- **30 Pranayama Techniques** with complete instructions
- Benefits, precautions, and contraindications for each practice
- Video tutorials and images
- Detailed step-by-step instructions

## 📱 Responsive Design

- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interface
- Fast loading times
- Adaptive layouts

## 🌙 Dark Mode

- System preference detection
- Toggle dark/light mode
- Persistent theme selection
- Eye-friendly color schemes

## 🔍 Search & Filter

- Full-text search for yoga practices
- Filter by difficulty level
- Filter by health conditions
- Pagination support
- Sorting options

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Support

For support, please create an issue in the repository or contact the development team.

## 🙏 Acknowledgments

- Yoga philosophy and traditional knowledge
- Open source community
- Contributors and testers

---

**Build Status:** ✅ Complete  
**Last Updated:** 2024  
**Version:** 1.0.0
