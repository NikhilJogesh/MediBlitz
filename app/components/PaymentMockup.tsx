import React from "react";
import { Box, Typography, TextField, Button, Paper, Stack } from "@mui/material";

const PaymentMockup = () => (
  <Paper elevation={6} sx={{ p: 3, borderRadius: 4, minWidth: 320, maxWidth: 350, background: "#fff", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
    <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#222" }}>
      Payment
    </Typography>
    <Stack spacing={2}>
      <TextField label="Email" variant="outlined" size="small" fullWidth />
      <TextField label="Card number" variant="outlined" size="small" fullWidth />
      <Stack direction="row" spacing={1}>
        <TextField label="MM/YY" variant="outlined" size="small" sx={{ flex: 1 }} />
        <TextField label="CVC" variant="outlined" size="small" sx={{ flex: 1 }} />
        <TextField label="ZIP" variant="outlined" size="small" sx={{ flex: 1 }} />
      </Stack>
      <Button variant="contained" sx={{ background: "#000", color: "#fff", fontWeight: 700, borderRadius: 2, py: 1.2, mt: 1, textTransform: "none", fontSize: "1rem", boxShadow: "none", '&:hover': { background: "#222" } }}>
        Pay
      </Button>
    </Stack>
  </Paper>
);

export default PaymentMockup;
