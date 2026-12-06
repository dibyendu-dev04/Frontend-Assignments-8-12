
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { Paper, Typography } from "@mui/material";

function RevenueChart({ orders }) {
  const groupedData = {};

  orders.forEach((order) => {
    const date = order.date;

    if (!groupedData[date]) {
      groupedData[date] = {
        date,
        revenue: 0,
        sales: 0,
      };
    }

    groupedData[date].revenue += order.amount;

    if (order.status === "Completed") {
      groupedData[date].sales += order.amount;
    }
  });

  const data = Object.values(groupedData).sort(
    (a, b) => a.date.localeCompare(b.date)
  );

  return (
    <Paper sx={{ p: 3, borderRadius: 3, flex: 2, minWidth: 0 }}>
      <Typography variant="h6" fontWeight="bold" mb={3}>
        Revenue / Sales Trend
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Line
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke="#3949ab"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="sales"
            name="Sales"
            stroke="#26a69a"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  );
}

export default RevenueChart;