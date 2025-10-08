import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Card, Paper, MenuItem, Select, Button,
  Table, TableBody, TableCell, TableHead, TableRow, Checkbox
} from '@mui/material';

function TeacherDashboard() {
  const [students, setStudents] = useState([]);
  const [filterYear, setFilterYear] = useState('');
  const [filterSection, setFilterSection] = useState('');
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().substr(0, 10);
  });
  const [attendance, setAttendance] = useState({});

  const allYears = ['1st', '2nd', '3rd', '4th'];
  const allSections = ['A', 'B', 'C', 'D', 'E'];

  useEffect(() => {
    fetch('http://localhost:5000/api/students')
      .then(res => res.json())
      .then(data => setStudents(data));
  }, []);

  const filteredStudents = students.filter(
    s => (filterYear ? s.year === filterYear : true) &&
         (filterSection ? s.section === filterSection : true)
  );

  // Use rollNo as key instead of student.id
  const handleAttendanceChange = (rollNo, present) => {
    setAttendance(prev => ({ ...prev, [rollNo]: present }));
  };

  const handleSubmit = () => {
    const payload = {
      date: selectedDate,
      year: filterYear,
      section: filterSection,
      attendance,
    };

    fetch('http://localhost:5000/api/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    .then(res => res.json())
    .then(data => {
      alert('Attendance saved successfully');
      // Optional UI updates here
    })
    .catch(err => {
      alert('Failed to save attendance');
      console.error(err);
    });
  };

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Card sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom color="primary">
          Teacher Dashboard
        </Typography>

        <Box sx={{ mb: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            style={{
              fontSize: 16,
              padding: 6,
              borderRadius: 4,
              border: '1px solid #ccc'
            }}
          />

          <Select
            value={filterYear}
            onChange={e => setFilterYear(e.target.value)}
            displayEmpty
            sx={{ bgcolor: '#f0f7fa' }}
          >
            <MenuItem value="">Select Year</MenuItem>
            {allYears.map(y => (
              <MenuItem key={y} value={y}>{y}</MenuItem>
            ))}
          </Select>

          <Select
            value={filterSection}
            onChange={e => setFilterSection(e.target.value)}
            displayEmpty
            sx={{ bgcolor: '#f0f7fa' }}
          >
            <MenuItem value="">Select Section</MenuItem>
            {allSections.map(s => (
              <MenuItem key={s} value={s}>{s}</MenuItem>
            ))}
          </Select>
        </Box>

        {filterYear && filterSection && (
          filteredStudents.length > 0 ? (
            <Paper variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Roll No</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Present</TableCell>
                    <TableCell>Absent</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredStudents.map(student => (
                    <TableRow key={student.id}>
                      <TableCell>{student.rollNo}</TableCell>
                      <TableCell>{student.name}</TableCell>
                      <TableCell>
                        <Checkbox
                          checked={attendance[student.rollNo] === true}
                          onChange={() => handleAttendanceChange(student.rollNo, true)}
                          color="success"
                        />
                      </TableCell>
                      <TableCell>
                        <Checkbox
                          checked={attendance[student.rollNo] === false}
                          onChange={() => handleAttendanceChange(student.rollNo, false)}
                          color="error"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Box sx={{ mt: 2, textAlign: 'right' }}>
                <Button variant="contained" color="primary" onClick={handleSubmit}>
                  Submit Attendance
                </Button>
              </Box>
            </Paper>
          ) : (
            <Box sx={{ mt: 4 }}>
              <Typography color="textSecondary">
                No students found for this year and section.
              </Typography>
            </Box>
          )
        )}
      </Card>
    </Container>
  );
}

export default TeacherDashboard;
