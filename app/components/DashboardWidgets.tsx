import React from "react";
import { Box, Paper, Typography, Stack, LinearProgress, Avatar } from "@mui/material";
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import FavoriteIcon from '@mui/icons-material/Favorite';
import GroupIcon from '@mui/icons-material/Group';

export const DashboardWidgets = ({ stats }: { stats: any }) => (
  <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} mb={4}>
    <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 4, display: 'flex', alignItems: 'center', gap: 2, background: '#fff' }}>
      <Avatar sx={{ bgcolor: '#d32f2f', width: 48, height: 48 }}>
        <GroupIcon />
      </Avatar>
      <Box>
        <Typography variant="h6" fontWeight={700} color="#d32f2f">{stats.totalPatients}</Typography>
        <Typography variant="body2" color="text.secondary">Total Patients</Typography>
      </Box>
    </Paper>
    <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 4, display: 'flex', alignItems: 'center', gap: 2, background: '#fff' }}>
      <Avatar sx={{ bgcolor: '#f44336', width: 48, height: 48 }}>
        <FavoriteIcon />
      </Avatar>
      <Box>
        <Typography variant="h6" fontWeight={700} color="#d32f2f">{stats.highRisk}</Typography>
        <Typography variant="body2" color="text.secondary">High Risk</Typography>
        <LinearProgress variant="determinate" value={stats.highRiskPercent} sx={{ height: 8, borderRadius: 4, mt: 1, bgcolor: '#f8f8f8', '& .MuiLinearProgress-bar': { bgcolor: '#d32f2f' } }} />
      </Box>
    </Paper>
    <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 4, display: 'flex', alignItems: 'center', gap: 2, background: '#fff' }}>
      <Avatar sx={{ bgcolor: '#ff9800', width: 48, height: 48 }}>
        <TrendingUpIcon />
      </Avatar>
      <Box>
        <Typography variant="h6" fontWeight={700} color="#d32f2f">{stats.newPatients}</Typography>
        <Typography variant="body2" color="text.secondary">New This Month</Typography>
      </Box>
    </Paper>
    <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 4, display: 'flex', alignItems: 'center', gap: 2, background: '#fff' }}>
      <Avatar sx={{ bgcolor: '#1976d2', width: 48, height: 48 }}>
        <LocalHospitalIcon />
      </Avatar>
      <Box>
        <Typography variant="h6" fontWeight={700} color="#d32f2f">{stats.doctors}</Typography>
        <Typography variant="body2" color="text.secondary">Doctors</Typography>
      </Box>
    </Paper>
  </Stack>
);
