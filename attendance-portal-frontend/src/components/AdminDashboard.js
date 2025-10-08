import React from 'react';
import { Container, Typography } from '@mui/material';

function AdminDashboard() {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      <Typography>
        Welcome, Admin! Manage system settings and reports here.
      </Typography>
    </Container>
  );
}

export default AdminDashboard;
