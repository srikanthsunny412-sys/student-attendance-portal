import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';

function StudentAttendance({ rollNo, year, section }) {
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().substr(0, 10);
  });

  const [status, setStatus] = useState(null);
  const [attendanceCount, setAttendanceCount] = useState({ present: 0, total: 0, percent: 0 });

  useEffect(() => {
    if (rollNo && date && year && section) {
      fetch(`http://localhost:5000/api/student/attendance?rollNo=${rollNo}&date=${date}&year=${year}&section=${section}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.marked) {
            setStatus(data.status);
          } else {
            setStatus(data.status || 'No data');
          }
        });
      // For demo, compute attendance percentage from all records
      fetch('http://localhost:5000/api/attendance/all')  // Optional API to fetch all attendance records for student (need backend support)
        .then(res => res.json())
        .then(records => {
          if (records && records.length > 0) {
            let presentCount = 0;
            records.forEach(record => {
              if (record.attendance[rollNo]) presentCount++;
            });
            const percent = Math.round((presentCount / records.length) * 100);
            setAttendanceCount({ present: presentCount, total: records.length, percent });
          }
        })
        .catch(() => {
          setAttendanceCount({ present: 0, total: 0, percent: 0 });
        });
    }
  }, [rollNo, date, year, section]);

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Attendance Status
        </Typography>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          style={{ marginBottom: 20, padding: 8, fontSize: 16 }}
        />
        <Typography variant="h6">
          Status on {date}: {status || 'No data'}
        </Typography>
        <Typography variant="h6" sx={{ mt: 3 }}>
          Total classes: {attendanceCount.total} <br />
          Days Present: {attendanceCount.present} <br />
          Attendance Percentage: {attendanceCount.percent}%
        </Typography>
      </Paper>
    </Container>
  );
}

export default StudentAttendance;
