'use client';

import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        textAlign: 'center',
        background: 'linear-gradient(to right, rgba(255,0,0,0.05), rgba(255,51,51,0.05))',
        borderTop: '1px solid rgba(255,0,0,0.1)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            '& span': {
              color: 'var(--primary)',
              fontWeight: 'bold',
            },
          }}
        >
          Made with ❤️ by <span>team Blitz Geist</span>
        </Typography>
      </motion.div>
    </Box>
  );
}
