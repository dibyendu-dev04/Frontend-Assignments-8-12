import { useState } from "react";

import {
  Box,
  Typography,
  Grid,
} from "@mui/material";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import RevenueChart from "./components/RevenueChart";
import OrderPieChart from "./components/OrderPieChart";
import RecentOrders from "./components/RecentOrders";
import Filters from "./components/Filters";

import { orders } from "./data/orders";

import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InventoryIcon from "@mui/icons-material/Inventory";
import PeopleIcon from "@mui/icons-material/People";

function App() {
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    category: "All",
    status: "All",
  });

  // Apply filters to orders
  const filteredOrders = orders.filter((order) => {
    const matchesCategory =
      filters.category === "All" ||
      order.category === filters.category;

    const matchesStatus =
      filters.status === "All" ||
      order.status === filters.status;

    const matchesStartDate =
      !filters.startDate ||
      order.date >= filters.startDate;

    const matchesEndDate =
      !filters.endDate ||
      order.date <= filters.endDate;

    return (
      matchesCategory &&
      matchesStatus &&
      matchesStartDate &&
      matchesEndDate
    );
  });

  // Calculate dashboard statistics
  const revenue = filteredOrders.reduce(
    (total, order) => total + order.amount,
    0
  );

  const sales = filteredOrders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + order.amount, 0);

  const totalOrders = filteredOrders.length;

  const totalCustomers = new Set(
    filteredOrders.map((order) => order.customer)
  ).size;

  return (
    <Box>
      <Header />

      <Box className="dashboard-layout">

        <Sidebar />

        <Box className="dashboard-content">

          <Typography variant="h4" fontWeight="bold" mb={1}>
            Dashboard
          </Typography>

          <Typography color="text.secondary" mb={3}>
            Welcome to your order management analytics.
          </Typography>

          {/* Filters */}

          <Filters
            filters={filters}
            setFilters={setFilters}
          />

          {/* Statistics Cards */}

          <Grid container spacing={2} mb={3}>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <StatCard
                title="Revenue"
                value={`₹${revenue.toLocaleString("en-IN")}`}
                icon={<AttachMoneyIcon />}
                color="#3949ab"
                subtitle="Total order value"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <StatCard
                title="Sales"
                value={`₹${sales.toLocaleString("en-IN")}`}
                icon={<ShoppingCartIcon />}
                color="#00897b"
                subtitle="Completed order value"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <StatCard
                title="Orders"
                value={totalOrders}
                icon={<InventoryIcon />}
                color="#fb8c00"
                subtitle="Total filtered orders"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <StatCard
                title="Customers"
                value={totalCustomers}
                icon={<PeopleIcon />}
                color="#8e24aa"
                subtitle="Unique customers"
              />
            </Grid>

          </Grid>

          {/* Charts */}

          <Box className="charts-container">
                <RevenueChart orders={filteredOrders} />
               <OrderPieChart orders={filteredOrders} />
          </Box>
          {/* Recent Orders */}

          <Box mt={3}>
            <RecentOrders orders={filteredOrders} />
          </Box>

        </Box>
      </Box>
    </Box>
  );
}

export default App;