import React, { useEffect, useState } from 'react';
import { TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper, Typography } from '@mui/material';

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/students')
      .then(res => res.json())
      .then(data => setStudents(data));
  }, []);

  return (
    <TableContainer component={Paper} sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom sx={{ m: 2 }}>
        Student Details
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Roll No</TableCell>
            <TableCell>Section</TableCell>
            <TableCell>Parent Phone</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map(student => (
            <TableRow key={student.id}>
              <TableCell>{student.name}</TableCell>
              <TableCell>{student.rollNo}</TableCell>
              <TableCell>{student.section}</TableCell>
              <TableCell>{student.parentPhone}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default StudentList;
