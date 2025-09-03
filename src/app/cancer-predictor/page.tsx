'use client';

import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Paper,
  CircularProgress,
} from '@mui/material';
import { motion } from 'framer-motion';

export default function CancerPredictor() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('http://localhost:8000/predict/cancer', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setPrediction(data.probability);
    } catch (error) {
      console.error('Error:', error);
      alert('Error predicting cancer. Please try again.');
    }
    setLoading(false);
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography variant="h4" component="h1" gutterBottom color="primary">
            Cancer Predictor
          </Typography>
        </motion.div>

        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="body1" paragraph>
            Upload a medical image for cancer prediction. Our AI model will analyze
            the image and provide a probability score for cancer detection.
          </Typography>

          <Box sx={{ my: 3 }}>
            <input
              accept="image/*"
              type="file"
              onChange={handleFileChange}
              style={{ display: 'none' }}
              id="image-upload"
            />
            <label htmlFor="image-upload">
              <Button variant="contained" component="span" color="primary">
                Upload Image
              </Button>
            </label>
            {selectedFile && (
              <Typography sx={{ mt: 2 }}>
                Selected file: {selectedFile.name}
              </Typography>
            )}
          </Box>

          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={!selectedFile || loading}
            sx={{ mt: 2 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Predict'}
          </Button>

          {prediction !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Paper elevation={2} sx={{ p: 3, mt: 3, bgcolor: 'background.default' }}>
                <Typography variant="h6" gutterBottom>
                  Prediction Result
                </Typography>
                <Typography variant="body1">
                  Cancer Probability: {(prediction * 100).toFixed(2)}%
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {prediction > 0.5
                    ? 'High probability of cancer detected. Please consult a medical professional immediately.'
                    : 'Low probability of cancer detected. Regular check-ups are still recommended.'}
                </Typography>
              </Paper>
            </motion.div>
          )}
        </Paper>
      </Box>
    </Container>
  );
}
