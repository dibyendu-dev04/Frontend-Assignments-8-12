
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { Paper, Typography } from "@mui/material";

const COLORS = [
  "#4caf50",
  "#2196f3",
  "#ff9800",
  "#f44336",
];

function OrderPieChart({ orders }) {
  const statuses = [
    "Completed",
    "Processing",
    "Pending",
    "Cancelled",
  ];

  const data = statuses.map((status) => ({
    name: status,
    value: orders.filter(
      (order) => order.status === status
    ).length,
  }));

  return (
    <Paper sx={{ p: 3, borderRadius: 3, flex: 1, minWidth: 0 }}>
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Order Status
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Paper>
  );
}

export default OrderPieChart;