"use client";

import { Container, Typography, Box, Paper } from '@mui/material';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography variant="h2" component="h1" gutterBottom color="primary">
            Welcome to MediBlitz
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" gutterBottom>
              Our Mission
            </Typography>
            <Typography paragraph>
              MediBlitz aims to revolutionize healthcare by leveraging artificial intelligence
              and data analytics to provide accurate disease prediction and patient monitoring
              services.
            </Typography>
          </Paper>

          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" gutterBottom>
              Impact
            </Typography>
            <Typography paragraph>
              - Early detection of diseases through AI-powered analysis
              - Improved patient monitoring with real-time insulin tracking
              - Enhanced healthcare data management
              - Better patient outcomes through predictive analytics
            </Typography>
          </Paper>

          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Future Goals
            </Typography>
            <Typography paragraph>
              - Expand our AI capabilities to detect more types of diseases
              - Integrate with more healthcare providers and systems
              - Develop mobile applications for better accessibility
              - Implement advanced analytics for personalized healthcare recommendations
            </Typography>
          </Paper>
        </motion.div>
      </Box>
    </Container>
  );
}
