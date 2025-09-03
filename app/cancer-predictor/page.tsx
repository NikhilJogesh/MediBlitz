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
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

export default function CancerPredictor() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedFile(file);
      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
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

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              my: 3,
            }}
          >
            <input
              accept="image/*"
              type="file"
              onChange={handleFileChange}
              style={{ display: 'none' }}
              id="image-upload"
            />
            <label htmlFor="image-upload">
              <Button
                variant="contained"
                component="span"
                color="primary"
                startIcon={<CloudUploadIcon />}
              >
                Upload Image
              </Button>
            </label>

            {previewUrl && (
              <Box
                sx={{
                  mt: 2,
                  width: '100%',
                  maxWidth: 400,
                  height: 300,
                  position: 'relative',
                }}
              >
                <img
                  src={previewUrl}
                  alt="Preview"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                  }}
                />
              </Box>
            )}

            {selectedFile && (
              <Typography variant="body2" color="textSecondary">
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
            fullWidth
          >
            {loading ? <CircularProgress size={24} /> : 'Analyze Image'}
          </Button>

          {prediction !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  mt: 3,
                  bgcolor: prediction > 0.5 ? '#ffebee' : '#e8f5e9',
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Prediction Result
                </Typography>
                <Typography variant="h4" color={prediction > 0.5 ? 'error' : 'success'}>
                  {(prediction * 100).toFixed(1)}%
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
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
