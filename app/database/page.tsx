'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Container,
  Paper,
  Typography,
  Fab,
  CircularProgress,
  Alert,
  TextField,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Snackbar,
  IconButton,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import type { Patient } from '../types/patient';
import AddPatientForm from '../components/AddPatientForm';
import { DashboardWidgets } from '../components/DashboardWidgets';

export default function Database() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ open: false, message: '', type: 'success' });

  // Dashboard stat widgets data
  const totalPatients = patients.length;
  const highRisk = patients.filter((p: Patient) => p.riskLevel === 'high').length;
  const newPatients = patients.filter((p: Patient) => {
    // Example: patients added in the last 30 days
    const days = (Date.now() - new Date(p.lastUpdated).getTime()) / (1000 * 60 * 60 * 24);
    return days <= 30;
  }).length;
  const doctors = Array.from(new Set(patients.map((p: Patient) => p.doctorReferred))).length;
  const stats = {
    totalPatients,
    highRisk,
    highRiskPercent: totalPatients ? (highRisk / totalPatients) * 100 : 0,
    newPatients,
    doctors,
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchPatients();
    }
  }, [isLoggedIn]);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('/api/patients');
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch patients');
      }
      const data = await response.json();
      if (!data.patients) {
        throw new Error('No patients data received');
      }
      setPatients(data.patients);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch patients data');
      console.error('Error fetching patients:', err);
    } finally {
      setLoading(false);
    }
  };
  const [isAddPatientOpen, setIsAddPatientOpen] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      username === process.env.NEXT_PUBLIC_ADMIN_USERNAME &&
      password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD
    ) {
      setIsLoggedIn(true);
      setError('');
      fetchPatients();
    } else {
      setError('Invalid credentials');
    }
  };

  // Removed duplicate fetchPatients function

  const handleAddPatient = (patientData: Patient) => {
    setPatients([...patients, patientData]);
    setIsAddPatientOpen(false);
  };

  const riskData = [
    { name: 'High Risk', value: patients.filter(p => p.riskLevel === 'high').length },
    { name: 'Medium Risk', value: patients.filter(p => p.riskLevel === 'medium').length },
    { name: 'Low Risk', value: patients.filter(p => p.riskLevel === 'low').length },
  ];

  const COLORS = ['#ff0000', '#ff9999', '#ffcccc'];

  if (!isLoggedIn) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ mt: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Paper elevation={3} sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom>
                Admin Login
              </Typography>
              <Box
                component="form"
                onSubmit={handleLogin}
                sx={{
                  mt: 2,
                }}
              >
                <TextField
                  fullWidth
                  label="Username"
                  margin="normal"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  margin="normal"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="primary"
                  sx={{ mt: 2 }}
                >
                  Login
                </Button>
              </Box>
            </Paper>
          </motion.div>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography variant="h4" gutterBottom color="primary">
            Patient Database Dashboard
          </Typography>
        </motion.div>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setIsAddPatientOpen(true)}
        >
          Add New Patient
        </Button>
      </Box>

      {/* Animated Stat Widgets */}
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
        <DashboardWidgets stats={stats} />
      </motion.div>

      <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', mt: 2 }}>
        {loading ? (
          <CircularProgress />
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Paper elevation={3} sx={{ p: 2, height: '400px', background: '#fff' }}>
                <Typography variant="h6" gutterBottom color="primary">
                  Patient Risk Distribution
                </Typography>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={150}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                      isAnimationActive
                    >
                      {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value, name) => [`${value} patients`, name]} />
                  </PieChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
            <Grid item xs={12}>
              <Paper elevation={3}>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Patient ID</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Age</TableCell>
                        <TableCell>Blood Group</TableCell>
                        <TableCell>Blood Pressure</TableCell>
                        <TableCell>Cholesterol</TableCell>
                        <TableCell>Doctor</TableCell>
                        <TableCell>Diagnosis</TableCell>
                        <TableCell>Risk Level</TableCell>
                        <TableCell>Last Updated</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {patients.map((patient, index) => (
                        <TableRow key={`${patient.patientId}-${index}`}>
                          <TableCell>{patient.patientId}</TableCell>
                          <TableCell>{patient.name}</TableCell>
                          <TableCell>{patient.age}</TableCell>
                          <TableCell>{patient.bloodGroup}</TableCell>
                          <TableCell>{patient.bloodPressure}</TableCell>
                          <TableCell>{patient.cholesterol}</TableCell>
                          <TableCell>{patient.doctorReferred}</TableCell>
                          <TableCell>{patient.diagnosis}</TableCell>
                          <TableCell>
                            <Box
                              sx={{
                                bgcolor:
                                  patient.riskLevel === 'high' ? 'error.main' :
                                  patient.riskLevel === 'medium' ? 'warning.main' : 'success.main',
                                color: 'white',
                                px: 2,
                                py: 0.5,
                                borderRadius: 1,
                                display: 'inline-block',
                                textTransform: 'capitalize'
                              }}
                            >
                              {patient.riskLevel}
                            </Box>
                          </TableCell>
                          <TableCell>
                            {new Date(patient.lastUpdated).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>
        )}
      </Paper>

      <AddPatientForm
        open={isAddPatientOpen}
        onClose={() => setIsAddPatientOpen(false)}
        onSubmit={handleAddPatient}
      />

      <Fab
        color="primary"
        sx={{ position: 'fixed', bottom: 16, right: 16 }}
        onClick={() => setIsAddPatientOpen(true)}
      >
        <AddIcon />
      </Fab>
    </Container>
  );
}
