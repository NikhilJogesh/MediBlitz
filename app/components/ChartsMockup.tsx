import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", volume: 4000 },
  { name: "Feb", volume: 3000 },
  { name: "Mar", volume: 5000 },
  { name: "Apr", volume: 4780 },
  { name: "May", volume: 5890 },
  { name: "Jun", volume: 4390 },
];

const ChartsMockup = () => (
  <Paper elevation={6} sx={{ p: 2, borderRadius: 4, minWidth: 220, maxWidth: 260, background: "#fff", boxShadow: "0 8px 32px rgba(0,0,0,0.10)", ml: 2 }}>
    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: "#222" }}>
      Gross Volume
    </Typography>
    <Box sx={{ width: "100%", height: 120 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip />
          <Line type="monotone" dataKey="volume" stroke="#2196f3" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  </Paper>
);

export default ChartsMockup;
