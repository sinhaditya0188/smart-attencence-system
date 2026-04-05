require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const path     = require('path');

const { router: studentRouter } = require('./routes/studentRoutes');
const attendanceRouter = require('./routes/attendanceRoutes');
const aiRouter         = require('./routes/aiRoutes');
const adminRouter      = require('./routes/adminRoutes');
const mlRouter         = require('./routes/mlRoutes');
const alertRouter      = require('./routes/alertRoutes');
const reportRouter     = require('./routes/reportRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/students',   studentRouter);
app.use('/api/attendance', attendanceRouter);
app.use('/api/ai',         aiRouter);
app.use('/api/admin',      adminRouter);
app.use('/api/ml',         mlRouter);
app.use('/api/alerts',     alertRouter);
app.use('/api/reports',    reportRouter);

const Admin = require('./models/Admin');

async function seedAdmin() {
  const exists = await Admin.findOne({ email: 'admin@university.edu' });
  if (!exists) {
    await Admin.create({
      name:     'University Admin',
      email:    'admin@university.edu',
      password: 'admin123'
    });
    console.log('Default admin created → email: admin@university.edu | password: admin123');
  }
}

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    await seedAdmin();
    app.listen(process.env.PORT || 3000, () =>
      console.log(`Server running on http://localhost:${process.env.PORT || 3000}`)
    );
  })
  .catch(err => console.error('DB connection error:', err));
