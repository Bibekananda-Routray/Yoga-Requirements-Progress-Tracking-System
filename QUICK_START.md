# 🚀 Quick Start Guide

## Project: Yoga Requirements & Progress Tracking System

This guide will help you get the MERN application running in minutes.

---

## 📦 Prerequisites

Before starting, ensure you have:
- **Node.js** (v14+) - Download from https://nodejs.org
- **MongoDB Atlas Account** - Sign up at https://www.mongodb.com/cloud/atlas (Free tier available)
- **Git** (Optional) - For version control
- **Code Editor** - VS Code recommended

---

## ⚡ Quick Setup (5 minutes)

### Step 1: MongoDB Setup
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project
4. Create a cluster (choose free tier)
5. Create a database user with username and password
6. Add your IP address to the whitelist
7. Get your connection string (it will look like):
   ```
   mongodb+srv://username:password@cluster0.mongodb.net/yoga-requirements?retryWrites=true&w=majority
   ```

### Step 2: Backend Setup

1. **Open terminal and navigate to backend**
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

4. **Edit .env file** (use your favorite editor)
   ```
   MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.mongodb.net/yoga-requirements?retryWrites=true&w=majority
   JWT_SECRET=your_random_secret_key_here_change_this
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:3000
   ```

5. **Seed the database** (Load 100 Asanas + 30 Pranayama)
   ```bash
   npm run seed
   ```
   You should see:
   ```
   ✓ Created 100 Yoga Asanas
   ✓ Created 30 Pranayama Techniques
   ✓ Database seeding completed successfully!
   ```

6. **Start the backend server**
   ```bash
   npm run dev
   ```
   You should see:
   ```
   Server running on port 5000
   MongoDB Connected: cluster0.mongodb.net
   ```

### Step 3: Frontend Setup

1. **Open NEW terminal and navigate to frontend**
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

4. **Start development server**
   ```bash
   npm start
   ```
   
   The application will open automatically at:
   ```
   http://localhost:3000
   ```

---

## 🎉 Success!

Your application is now running!

### What to do next:

1. **Create an account**
   - Go to http://localhost:3000
   - Click "Get Started Free"
   - Fill in your details and register

2. **Set up your health profile**
   - Fill in your age, gender, height, weight
   - Add your health conditions (optional)
   - System will calculate your BMI automatically

3. **Get personalized recommendations**
   - Go to Dashboard
   - See recommended yoga asanas and pranayama
   - Recommendations are based on your health profile

4. **Browse the yoga library**
   - View 100+ yoga asanas
   - View 30+ pranayama techniques
   - Search and filter by difficulty

5. **Track your progress**
   - Log daily metrics (weight, blood pressure, mood, etc.)
   - Watch beautiful charts update in real-time
   - Monitor your wellness journey

---

## 🔧 Common Issues & Solutions

### Issue: "MongoDB connection failed"
**Solution:**
- Check your MONGO_URI in .env
- Make sure your MongoDB Atlas whitelist includes your IP
- Verify username and password are correct

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Change PORT in .env to 5001 or 5002
# Then restart npm run dev
```

### Issue: "npm: command not found"
**Solution:**
- Install Node.js from https://nodejs.org
- Restart your terminal after installation

### Issue: Frontend can't connect to backend
**Solution:**
- Verify backend is running on port 5000
- Check REACT_APP_API_URL in frontend .env
- Ensure it's set to: `http://localhost:5000/api`

---

## 📁 Project Structure

```
YogaRequirements/
├── backend/          ← API Server
│   ├── server.js
│   └── package.json
├── frontend/         ← React App
│   ├── src/
│   └── package.json
└── README.md
```

---

## 🛑 Stopping the Servers

**To stop backend or frontend:**
- Press `Ctrl + C` in the terminal

---

## 📊 Default User Credentials

After seeding, you can create a new account:
- Email: any@email.com
- Password: any password (min 6 chars)

---

## 🌐 Important URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000/api |
| MongoDB | https://www.mongodb.com/cloud/atlas |

---

## 📚 Features Overview

✅ **100 Yoga Asanas** - Complete database with instructions  
✅ **30 Pranayama** - Breathing techniques  
✅ **Health Tracking** - BMI, BP, Sugar levels  
✅ **Smart Recommendations** - Based on your health  
✅ **Progress Analytics** - Beautiful charts  
✅ **Dark Mode** - Eye-friendly interface  
✅ **Mobile Responsive** - Works on all devices  

---

## 🔒 Security Notes

The application includes:
- Password hashing
- JWT authentication
- CORS protection
- Rate limiting
- Input validation

---

## 📖 Full Documentation

For detailed information, see:
- `README.md` - Complete project overview
- `PROJECT_CHECKLIST.md` - Feature completion status
- `.env.example` - Environment variables

---

## ✨ Tips

1. **Dark Mode**: Click the moon icon in navbar to toggle dark mode
2. **Mobile Testing**: Press F12 and click device icon to test mobile view
3. **Yoga Library**: Search for any yoga pose by name
4. **Progress Tracking**: Log daily to see charts update
5. **Health Profile**: Update your health conditions for better recommendations

---

## 🚀 Next Steps After Setup

1. ✅ Explore the yoga library
2. ✅ Complete your health profile
3. ✅ Get personalized recommendations
4. ✅ Start logging daily progress
5. ✅ View your analytics dashboard

---

## 💡 Pro Tips

- Enable notifications for daily reminders
- Download progress reports
- Share your wellness journey
- Explore advanced features

---

## 🆘 Need Help?

1. Check error messages in console (F12)
2. Verify all .env variables are set
3. Ensure backend server is running
4. Clear browser cache (Ctrl+Shift+Delete)
5. Restart both servers

---

## 🎓 Learn More

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [MongoDB Guide](https://docs.mongodb.com)
- [Express.js](https://expressjs.com)

---

**Happy Yoga Journey! 🧘‍♀️🧘**

**Build Status**: ✅ Complete & Ready to Use
