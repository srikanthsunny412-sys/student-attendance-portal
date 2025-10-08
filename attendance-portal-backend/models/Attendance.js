const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  date: { type: String, required: true },
  year: { type: String, required: true },
  section: { type: String, required: true },
  attendance: {
    type: Map,
    of: Boolean,
    required: true
  }
});

const Attendance = mongoose.model('Attendance', attendanceSchema);
module.exports = Attendance;
