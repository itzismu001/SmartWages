const mongoose = require('mongoose');

const WorkerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  role: { type: String, default: "General" },
  dailyWage: { type: Number, required: true },
  attendance: [
    {
      date: { type: String }, // Format: YYYY-MM-DD
      status: { type: String, enum: ['Present', 'Half Day', 'Night Shift', 'Absent'] }
    }
  ],
  advances: [
    {
      date: { type: String },
      amount: { type: Number }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Worker', WorkerSchema);