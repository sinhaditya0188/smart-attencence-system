# Smart Attendance System

AI-powered student attendance tracking with anomaly detection and insights.

## Features
- Student registration & JWT authentication
- Mark attendance (present / absent / late) per subject
- Dashboard with live stats
- **AI Insights** — per-student attendance analysis via GPT-3.5
- **AI Anomaly Detection** — flags students with low attendance or consecutive absences
- **AI Chat** — ask attendance-related questions in natural language
- **Smart Email Alerts** — automatic warning emails for low attendance / repeated absences
- **Weekly PDF Reports** — admin can download weekly attendance summary

## Tech Stack
- **Backend**: Node.js, Express, MongoDB (Mongoose)
- **AI**: OpenAI GPT-3.5-turbo
- **Frontend**: Vanilla HTML/CSS/JS

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Edit `.env`:
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/smart-attendance
JWT_SECRET=your_secret_key
OPENAI_API_KEY=sk-...your_openai_key...

# Campus geofence (optional)
CAMPUS_LAT=12.9716
CAMPUS_LNG=77.5946
CAMPUS_RADIUS_METERS=600

# Smart alert email config
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
ALERT_FROM_EMAIL=attendance-alerts@university.edu
ALERT_COOLDOWN_HOURS=24
```

### 3. Start MongoDB
Make sure MongoDB is running locally, or replace `MONGO_URI` with your Atlas connection string.

### 4. Run the server
```bash
npm run dev   # development (nodemon)
npm start     # production
```

### 5. Open in browser
```
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/students/register` | Register student |
| POST | `/api/students/login` | Login |
| GET  | `/api/students` | List all students |
| POST | `/api/attendance` | Mark attendance |
| GET  | `/api/attendance` | All records |
| GET  | `/api/attendance/student/:id` | Student records |
| GET  | `/api/attendance/summary/:id` | Stats summary |
| POST | `/api/alerts/send-risk` | Send risk alert emails (admin) |
| GET  | `/api/reports/weekly-attendance.pdf` | Download weekly PDF report (admin) |
| GET  | `/api/ai/insight/:studentId` | AI insight for student |
| GET  | `/api/ai/anomalies` | Detect attendance anomalies |
| POST | `/api/ai/chat` | AI chat assistant |


Default admin created → email: admin@university.edu | password: admin123
