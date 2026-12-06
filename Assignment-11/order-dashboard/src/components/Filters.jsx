import {
  Paper,
  Box,
  TextField,
  MenuItem,
  Typography,
} from "@mui/material";

function Filters({ filters, setFilters }) {
  const handleChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Paper sx={{ p: 2, borderRadius: 3, mb: 3 }}>
      <Typography variant="subtitle1" fontWeight="bold" mb={2}>
        Filter Orders
      </Typography>

      <Box className="filter-container">
        <TextField
          label="Start Date"
          type="date"
          size="small"
          value={filters.startDate}
          onChange={(e) =>
            handleChange("startDate", e.target.value)
          }
          slotProps={{ inputLabel: { shrink: true } }}
        />

        <TextField
          label="End Date"
          type="date"
          size="small"
          value={filters.endDate}
          onChange={(e) =>
            handleChange("endDate", e.target.value)
          }
          slotProps={{ inputLabel: { shrink: true } }}
        />

        <TextField
          select
          label="Category"
          size="small"
          value={filters.category}
          onChange={(e) =>
            handleChange("category", e.target.value)
          }
        >
          <MenuItem value="All">All Categories</MenuItem>
          <MenuItem value="Electronics">Electronics</MenuItem>
          <MenuItem value="Clothing">Clothing</MenuItem>
          <MenuItem value="Furniture">Furniture</MenuItem>
        </TextField>

        <TextField
          select
          label="Status"
          size="small"
          value={filters.status}
          onChange={(e) =>
            handleChange("status", e.target.value)
          }
        >
          <MenuItem value="All">All Statuses</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
          <MenuItem value="Processing">Processing</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="Cancelled">Cancelled</MenuItem>
        </TextField>
      </Box>
    </Paper>
  );
}

export default Filters;