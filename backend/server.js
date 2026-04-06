require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes, Op } = require('sequelize');

const app = express();

// --- CORS CONFIGURATION ---
// Update the origin to your actual Vercel URL once you have it
app.use(cors({
  origin: '*', // For placement/testing, '*' is fine. For production, use your Vercel URL.
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// 1. DATABASE CONNECTION (Updated for Render SSL)
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false // Required for Render/Heroku managed databases
    }
  }
});

// 2. MODELS
const Worker = sequelize.define('Worker', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, defaultValue: "General" },
  dailyWage: { type: DataTypes.FLOAT, allowNull: false }
});

const Attendance = sequelize.define('Attendance', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'Present' } 
});

const Advance = sequelize.define('Advance', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  amount: { type: DataTypes.FLOAT, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  reason: { type: DataTypes.STRING, defaultValue: "Personal" }
});

// 3. RELATIONSHIPS
Worker.hasMany(Attendance, { onDelete: 'CASCADE' });
Attendance.belongsTo(Worker);

Worker.hasMany(Advance, { onDelete: 'CASCADE' });
Advance.belongsTo(Worker);

// 4. SYNC DATABASE
sequelize.sync({ alter: true })
  .then(() => console.log("✅ PostgreSQL Connected & All Tables Updated!"))
  .catch(err => console.error("❌ DB Sync Error:", err));

// --- 5. API ROUTES ---

// WORKER ROUTES
app.get('/api/workers', async (req, res) => {
  try {
    const workers = await Worker.findAll();
    res.json(workers);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/workers', async (req, res) => {
  try {
    const newWorker = await Worker.create(req.body);
    res.status(201).json(newWorker);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// ATTENDANCE ROUTES
app.get('/api/attendance/:date', async (req, res) => {
  try {
    const records = await Attendance.findAll({
      where: { date: req.params.date },
      include: [{ model: Worker, attributes: ['name', 'role'] }]
    });
    res.json(records);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/attendance', async (req, res) => {
  const { workerId, date, status } = req.body;
  try {
    const [record] = await Attendance.upsert({
      WorkerId: workerId,
      date,
      status
    });
    res.status(200).json(record);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// ADVANCE ROUTES
app.get('/api/advances', async (req, res) => {
  try {
    const advances = await Advance.findAll({
      include: [{ model: Worker, attributes: ['name'] }],
      order: [['date', 'DESC']]
    });
    res.json(advances);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/advances', async (req, res) => {
  try {
    const newAdvance = await Advance.create({
      WorkerId: req.body.workerId,
      amount: req.body.amount,
      date: req.body.date,
      reason: req.body.reason
    });
    res.status(201).json(newAdvance);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// SALARY CALCULATION ROUTE
app.get('/api/salary-report', async (req, res) => {
  try {
    const workers = await Worker.findAll({
      include: [Attendance, Advance]
    });
    const report = workers.map(worker => {
      const presentDays = (worker.Attendances || []).reduce((sum, att) => {
        if (att.status === 'Present') return sum + 1;
        if (att.status === 'Half-Day') return sum + 0.5;
        return sum;
      }, 0);
      const totalAdvances = (worker.Advances || []).reduce((sum, adv) => sum + adv.amount, 0);
      const grossSalary = presentDays * worker.dailyWage;
      return {
        id: worker.id,
        name: worker.name,
        dailyWage: worker.dailyWage,
        presentDays,
        grossSalary,
        totalAdvances,
        netSalary: grossSalary - totalAdvances
      };
    });
    res.json(report);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DASHBOARD STATS ROUTE
app.get('/api/dashboard-stats', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const totalWorkers = await Worker.count();
    const todayPresent = await Attendance.count({ where: { date: today, status: 'Present' } });
    const totalAdvances = await Advance.sum('amount') || 0;
    
    const workers = await Worker.findAll({ include: [Attendance, Advance] });
    let totalPayable = 0;

    workers.forEach(worker => {
      const presentDays = (worker.Attendances || []).reduce((sum, att) => {
        if (att.status === 'Present') return sum + 1;
        if (att.status === 'Half-Day') return sum + 0.5;
        return sum;
      }, 0);
      const advancesTaken = (worker.Advances || []).reduce((sum, adv) => sum + adv.amount, 0);
      totalPayable += (presentDays * worker.dailyWage) - advancesTaken;
    });

    const recentAdvances = await Advance.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']],
      include: [{ model: Worker, attributes: ['name'] }]
    });

    res.json({ totalWorkers, todayPresent, totalAdvances, totalPayable, recentAdvances });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// START SERVER (Updated for Render Deployment)
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 SmartWage Backend Live on port ${PORT}`);
});