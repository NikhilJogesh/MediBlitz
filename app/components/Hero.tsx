"use client";
import React from "react";
import { Box, Typography, Button, Stack, Paper, Grid } from "@mui/material";
import PaymentMockup from "./PaymentMockup";
import ChartsMockup from "./ChartsMockup";

export const Hero = () => (
  <Box sx={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", pt: 12 }}>
    <Grid container spacing={6} alignItems="center" justifyContent="center">
      {/* Left: Text */}
      <Grid item xs={12} md={6}>
        <Typography variant="h2" sx={{ fontWeight: 900, fontSize: { xs: "2.5rem", md: "3.5rem" }, mb: 3, lineHeight: 1.1 }}>
          <Box component="span" sx={{ color: "#ff3366" }}>Payments</Box>{" "}
          <Box component="span" sx={{ color: "#000" }}>infrastructure</Box>{" "}
          <Box component="span" sx={{ color: "#2196f3" }}>for the internet</Box>
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, color: "#fff", maxWidth: 500 }}>
          Stripe provides APIs and tools to build and scale financial infrastructure for the internet. Accept payments, send payouts, and manage businesses online.
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
          <Button variant="contained" sx={{ background: "#ff3366", color: "#fff", fontWeight: 700, px: 4, borderRadius: 2, textTransform: "none", boxShadow: "none", '&:hover': { background: "#ff1744" } }}>
            Start now
          </Button>
          <Button variant="text" sx={{ color: "#fff", fontWeight: 500, textTransform: "none" }}>
            Contact sales
          </Button>
        </Stack>
      </Grid>
      {/* Right: Visual */}
      <Grid item xs={12} md={6}>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: "center", justifyContent: "center", gap: 3 }}>
          <PaymentMockup />
          <ChartsMockup />
        </Box>
      </Grid>
    </Grid>
  </Box>
);
