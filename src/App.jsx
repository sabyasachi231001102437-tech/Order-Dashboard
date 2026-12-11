
import React, { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Chip,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

import "./App.css";

// Sample order data
const initialOrders = [
  { id: "ORD001", customer: "Rahul", category: "Electronics", amount: 12000, sales: 2, status: "Completed", date: "2026-12-01" },
  { id: "ORD002", customer: "Amit", category: "Fashion", amount: 3500, sales: 3, status: "Processing", date: "2026-12-02" },
  { id: "ORD003", customer: "Priya", category: "Electronics", amount: 8000, sales: 1, status: "Pending", date: "2026-12-03" },
  { id: "ORD004", customer: "Sneha", category: "Grocery", amount: 2500, sales: 5, status: "Completed", date: "2026-12-04" },
  { id: "ORD005", customer: "Rohit", category: "Fashion", amount: 5000, sales: 2, status: "Cancelled", date: "2026-12-05" },
  { id: "ORD006", customer: "Anjali", category: "Electronics", amount: 15000, sales: 2, status: "Completed", date: "2026-12-06" },
  { id: "ORD007", customer: "Karan", category: "Grocery", amount: 1800, sales: 4, status: "Processing", date: "2026-12-07" },
  { id: "ORD008", customer: "Neha", category: "Fashion", amount: 4200, sales: 2, status: "Pending", date: "2026-12-08" },
  { id: "ORD009", customer: "Arjun", category: "Electronics", amount: 9500, sales: 1, status: "Completed", date: "2026-12-09" },
  { id: "ORD010", customer: "Pooja", category: "Grocery", amount: 3000, sales: 6, status: "Cancelled", date: "2026-12-10" },
  { id: "ORD011", customer: "Suman", category: "Fashion", amount: 6200, sales: 3, status: "Completed", date: "2026-12-11" },
  { id: "ORD012", customer: "Riya", category: "Electronics", amount: 11000, sales: 2, status: "Processing", date: "2026-12-12" }
];

const statusColors = {
  Completed: "#16a34a",
  Processing: "#2563eb",
  Pending: "#f59e0b",
  Cancelled: "#dc2626"
};

const formatMoney = (amount) =>
  "₹" + amount.toLocaleString("en-IN");

function App() {
  const [orders] = useState(initialOrders);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const dateMatch =
      (!startDate || order.date >= startDate) &&
      (!endDate || order.date <= endDate);

    const categoryMatch =
      category === "All" || order.category === category;

    const statusMatch =
      status === "All" || order.status === status;

    return dateMatch && categoryMatch && statusMatch;
  });

  // Dashboard calculations
  const revenue = filteredOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.amount, 0);

  const sales = filteredOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.sales, 0);

  const totalOrders = filteredOrders.length;

  const customers = new Set(
    filteredOrders.map((o) => o.customer)
  ).size;

  // Line chart data
  const trendMap = {};

  filteredOrders
    .filter((o) => o.status !== "Cancelled")
    .forEach((order) => {
      if (!trendMap[order.date]) {
        trendMap[order.date] = {
          date: order.date.slice(5),
          revenue: 0,
          sales: 0
        };
      }

      trendMap[order.date].revenue += order.amount;
      trendMap[order.date].sales += order.sales;
    });

  const trendData = Object.values(trendMap).sort(
    (a, b) => a.date.localeCompare(b.date)
  );

  // Pie chart data
  const pieData = ["Completed", "Processing", "Pending", "Cancelled"]
    .map((name) => ({
      name,
      value: filteredOrders.filter(
        (o) => o.status === name
      ).length
    }))
    .filter((item) => item.value > 0);

  // Reset filters
  const resetFilters = () => {
    setStartDate("");
    setEndDate("");
    setCategory("All");
    setStatus("All");
  };

  // Summary widget component
  const SummaryCard = ({ title, value, color, icon }) => (
    <Card className="summary-card">
      <CardContent>
        <Typography color="text.secondary" variant="subtitle2">
          {title}
        </Typography>

        <Typography variant="h4" fontWeight="bold" sx={{ color, my: 1 }}>
          {value}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {icon} Order Management Overview
        </Typography>
      </CardContent>
    </Card>
  );

  return (
    <Box className="dashboard">

      {/* Header */}
      <Box className="header">
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Order Management Dashboard
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Monitor your business performance and orders
          </Typography>
        </Box>

        <Button variant="contained" onClick={resetFilters}>
          Reset Filters
        </Button>
      </Box>

      {/* Dashboard Widgets */}
      <Typography variant="h5" className="section-heading">
        Dashboard Overview
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="Revenue"
            value={formatMoney(revenue)}
            color="#16a34a"
            icon="💰"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="Sales"
            value={sales}
            color="#2563eb"
            icon="🛒"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="Orders"
            value={totalOrders}
            color="#9333ea"
            icon="📦"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="Customers"
            value={customers}
            color="#ea580c"
            icon="👥"
          />
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper className="filter-panel" elevation={2}>
        <Typography variant="h6" gutterBottom>
          Filter Orders
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              type="date"
              label="Start Date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              inputProps={{ max: endDate || undefined }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              type="date"
              label="End Date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              inputProps={{ min: startDate || undefined }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              fullWidth
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <MenuItem value="All">All Categories</MenuItem>
              <MenuItem value="Electronics">Electronics</MenuItem>
              <MenuItem value="Fashion">Fashion</MenuItem>
              <MenuItem value="Grocery">Grocery</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              fullWidth
              label="Order Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="All">All Status</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Processing">Processing</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Cancelled">Cancelled</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {/* Charts */}
      <Typography variant="h5" className="section-heading">
        Analytics & Reports
      </Typography>

      <Grid container spacing={3}>

        {/* Line Chart */}
        <Grid item xs={12} md={7}>
          <Paper className="chart-panel">
            <Typography variant="h6" gutterBottom>
              Revenue / Sales Trend
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />

                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue (₹)"
                  stroke="#16a34a"
                  strokeWidth={3}
                  activeDot={{ r: 6 }}
                />

                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="sales"
                  name="Sales (Units)"
                  stroke="#2563eb"
                  strokeWidth={3}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>

            {trendData.length === 0 && (
              <Typography align="center">
                No trend data available.
              </Typography>
            )}
          </Paper>
        </Grid>

        {/* Pie Chart */}
        <Grid item xs={12} md={5}>
          <Paper className="chart-panel">
            <Typography variant="h6" gutterBottom>
              Order Status
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={statusColors[entry.name]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>

            {pieData.length === 0 && (
              <Typography align="center">
                No order status data available.
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Recent Orders Table */}
      <Paper className="table-panel">
        <Typography variant="h5" gutterBottom>
          Recent Orders
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Order ID</b></TableCell>
                <TableCell><b>Customer</b></TableCell>
                <TableCell><b>Category</b></TableCell>
                <TableCell><b>Date</b></TableCell>
                <TableCell><b>Amount</b></TableCell>
                <TableCell><b>Status</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredOrders.length > 0 ? (
                [...filteredOrders]
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((order) => (
                    <TableRow key={order.id} hover>
                      <TableCell>{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>{order.category}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>
                        {formatMoney(order.amount)}
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={order.status}
                          size="small"
                          sx={{
                            backgroundColor: statusColors[order.status],
                            color: "white",
                            fontWeight: "bold"
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No orders found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Footer */}
      <Box className="footer">
        <Typography variant="body2">
          React Dashboard | Recharts + Material UI
        </Typography>
      </Box>

    </Box>
  );
}

export default App;
