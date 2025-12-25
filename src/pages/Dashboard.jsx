import React from "react";
import { Grid, Paper, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", sales: 4000, pv: 2400 },
  { name: "Tue", sales: 3000, pv: 1398 },
  { name: "Wed", sales: 2000, pv: 9800 },
  { name: "Thu", sales: 2780, pv: 3908 },
  { name: "Fri", sales: 1890, pv: 4800 },
];

const Dashboard = () => {
  return (
    <Grid container spacing={3}>
      {/* Chart Section */}
      <Grid item xs={12} md={8}>
        <Paper
          sx={{ p: 2, display: "flex", flexDirection: "column", height: 300 }}
        >
          <Typography component="h2" variant="h6" color="primary" gutterBottom>
            Weekly Sales Trend
          </Typography>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#8884d8"
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>

      {/* Stats Section */}
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 2, height: 300 }}>
          <Typography variant="h6" color="primary">
            Summary
          </Typography>
          <Typography variant="h3" sx={{ mt: 5 }}>
            $12,450
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Total Revenue
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default Dashboard;
