import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { useLocation } from 'react-router-dom';

function StudentDashboard() {
  const location = useLocation();
  const { rollNo, name } = location.state || { rollNo: '', name: '' };

  const [status, setStatus] = useState('');
  const [attendancePercent, setAttendancePercent] = useState(null);
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().substring(0, 10);
  });

  useEffect(() => {
    if (!rollNo) return;

    fetch(`http://localhost:5000/api/student/attendance?rollNo=${rollNo}&date=${selectedDate}&year=2nd&section=B`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.marked) {
          setStatus(data.status);
        } else {
          setStatus('Attendance not yet marked for this date');
        }
      });

    fetch(`http://localhost:5000/api/attendanceRecords?rollNo=${rollNo}&year=2nd&section=B`)
      .then(res => res.json())
      .then(records => {
        if (records && records.length > 0) {
          let presentCount = 0;
          records.forEach(record => {
            if (record.attendance && record.attendance[rollNo]) {
              presentCount++;
            }
          });
          const percentage = Math.round((presentCount / records.length) * 100);
          setAttendancePercent(percentage);
        } else {
          setAttendancePercent(0);
        }
      })
      .catch(() => {
        setAttendancePercent(0);
      });
  }, [rollNo, selectedDate]);

  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <Card sx={{ bgcolor: '#f0f7fa', p: 3 }}>
        <CardContent>
          <Typography variant="h3" gutterBottom color="#1976d2" align="center">
            Welcome, {name || 'Student'}!
          </Typography>

          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <input
              type="date"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              style={{ fontSize: 18, padding: 6 }}
            />
          </Box>

          <Typography variant="h6" align="center">
            Attendance Status for {selectedDate}: <strong>{status}</strong>
          </Typography>

          {attendancePercent !== null && (
            <Typography variant="h5" align="center" mt={3} color="green">
              Attendance Percentage: {attendancePercent}%
            </Typography>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}

export default StudentDashboard;
