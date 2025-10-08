import LoginForm from './components/LoginForm';
import myLogo from './images/mylogo.png'; // Logo import
import StudentAttendance from './components/StudentAttendance';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Box, Stack } from '@mui/material';

import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';
import StudentList from './components/StudentList';

// Home page with role buttons and logo
function Home() {
  const navigate = useNavigate();
  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Box sx={{ textAlign: 'center', p: 4, bgcolor: '#f5f7fa', borderRadius: 2, boxShadow: 6 }}>
        {/* Display logo here */}
        <img src={myLogo} alt="Logo" style={{ width: 150, marginBottom: 20 }} />

        <Typography variant="h3" gutterBottom color="#1a237e">Attendance Portal</Typography>
        <Typography variant="h6" color="text.secondary" mb={4}>Welcome! Select your role to continue:</Typography>
        <Stack spacing={2} direction="row" justifyContent="center">
          <Button variant="contained" color="primary" size="large" onClick={() => navigate('/login/teacher')}>Teacher</Button>
          <Button variant="contained" color="secondary" size="large" onClick={() => navigate('/login/student')}>Student</Button>
          <Button variant="contained" color="success" size="large" onClick={() => navigate('/login/admin')}>Admin</Button>
        </Stack>
      </Box>
    </Container>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login/teacher" element={<LoginForm role="teacher" />} />
        <Route path="/login/student" element={<LoginForm role="student" />} />
        <Route path="/login/admin" element={<LoginForm role="admin" />} />
        <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
        <Route path="/dashboard/student" element={<StudentDashboard />} />
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/students" element={<StudentList />} />
      </Routes>
    </Router>
  );
}

export default App;
