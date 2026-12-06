
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, ResponsiveContainer
} from "recharts";

const COLORS = [
  "#8884d8", "#82ca9d", "#ffc658",
  "#ff8042", "#0088fe", "#ff6384", "#a78bfa"
];

function Charts({ transactions }) {

  // Pie chart data
  const categoryData = Object.values(
    transactions
      .filter((t) => t.type === "Expense")
      .reduce((acc, item) => {
        acc[item.category] = acc[item.category] || {
          name: item.category,
          value: 0
        };

        acc[item.category].value += Number(item.amount);
        return acc;
      }, {})
  );

  // Bar chart data
  const barData = [
    {
      name: "Income",
      amount: transactions
        .filter((t) => t.type === "Income")
        .reduce((sum, t) => sum + Number(t.amount), 0)
    },
    {
      name: "Expense",
      amount: transactions
        .filter((t) => t.type === "Expense")
        .reduce((sum, t) => sum + Number(t.amount), 0)
    }
  ];

  // Line chart data
  const dailyData = Object.values(
    transactions
      .filter((t) => t.type === "Expense")
      .reduce((acc, item) => {
        acc[item.date] = acc[item.date] || {
          date: item.date,
          amount: 0
        };

        acc[item.date].amount += Number(item.amount);
        return acc;
      }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="charts-grid">

      <div className="chart-card">
        <h3>Expenses by Category</h3>

        {categoryData.length === 0 ? (
          <p className="empty">No expense data available.</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                outerRadius={85}
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${value}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="chart-card">
        <h3>Income vs Expense</h3>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="amount" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card line-card">
        <h3>Daily Expense Trend</h3>

        {dailyData.length === 0 ? (
          <p className="empty">No daily expense data available.</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#8884d8"
                strokeWidth={3}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

    </div>
  );
}

export default Charts;
