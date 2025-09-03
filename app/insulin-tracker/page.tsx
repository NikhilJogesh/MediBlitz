'use client';

import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  TextField,
  CircularProgress,
  Grid,
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { motion } from 'framer-motion';

interface GlucoseData {
  timestamp: string;
  value: number;
}

export default function InsulinTracker() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [glucoseData, setGlucoseData] = useState<GlucoseData[]>([]);

  const fetchGlucoseData = async () => {
    setLoading(true);
    try {
      // Simulate API call to Dexcom/Libre
      const mockData = Array.from({ length: 24 }, (_, i) => ({
        timestamp: `${i}:00`,
        value: Math.random() * 100 + 70, // Random glucose values between 70-170
      }));
      setGlucoseData(mockData);
    } catch (error) {
      console.error('Error fetching glucose data:', error);
      alert('Error fetching glucose data. Please try again.');
    }
    setLoading(false);
  };

  const handleLogin = async () => {
    // Add actual authentication logic here
    setIsLoggedIn(true);
    fetchGlucoseData();
  };

  if (!isLoggedIn) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ my: 4 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Paper elevation={3} sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom color="primary">
                Insulin Tracker Login
              </Typography>
              <TextField
                fullWidth
                label="User ID"
                margin="normal"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button
                fullWidth
                variant="contained"
                color="primary"
                sx={{ mt: 2 }}
                onClick={handleLogin}
              >
                Login
              </Button>
            </Paper>
          </motion.div>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography variant="h4" gutterBottom color="primary">
            Glucose Monitoring Dashboard
          </Typography>
        </motion.div>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Paper elevation={3} sx={{ p: 3 }}>
              {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                  <CircularProgress />
                </Box>
              ) : (
                <>
                  <Typography variant="h6" gutterBottom>
                    24-Hour Glucose Levels
                  </Typography>
                  <Box sx={{ height: 400, mt: 2 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={glucoseData}
                        margin={{
                          top: 5,
                          right: 30,
                          left: 20,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="timestamp" />
                        <YAxis domain={[0, 200]} />
                        <Tooltip />
                        <ReferenceLine y={180} stroke="red" label="High" />
                        <ReferenceLine y={70} stroke="red" label="Low" />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#ff0000"
                          strokeWidth={2}
                          dot={{ fill: '#ff0000' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </>
              )}
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Statistics
              </Typography>
              <Typography variant="body1">
                Average Glucose Level:{' '}
                {glucoseData.length > 0
                  ? (
                      glucoseData.reduce((acc, curr) => acc + curr.value, 0) /
                      glucoseData.length
                    ).toFixed(1)
                  : 'N/A'}{' '}
                mg/dL
              </Typography>
              <Typography variant="body1">
                Highest Reading:{' '}
                {glucoseData.length > 0
                  ? Math.max(...glucoseData.map((data) => data.value)).toFixed(1)
                  : 'N/A'}{' '}
                mg/dL
              </Typography>
              <Typography variant="body1">
                Lowest Reading:{' '}
                {glucoseData.length > 0
                  ? Math.min(...glucoseData.map((data) => data.value)).toFixed(1)
                  : 'N/A'}{' '}
                mg/dL
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Actions
              </Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={fetchGlucoseData}
                sx={{ mr: 2 }}
              >
                Refresh Data
              </Button>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => {
                  setIsLoggedIn(false);
                  setGlucoseData([]);
                }}
              >
                Logout
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
