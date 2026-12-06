
import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

function StatCard({ title, value, icon, color, subtitle }) {
  return (
    <Card
      sx={{
        flex: 1,
        minWidth: 180,
        borderRadius: 3,
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between">
          <Box>
            <Typography color="text.secondary">
              {title}
            </Typography>

            <Typography variant="h5" fontWeight="bold" mt={1}>
              {value}
            </Typography>

            <Typography variant="caption" color="success.main">
              {subtitle}
            </Typography>
          </Box>

          <Box
            sx={{
              background: color,
              color: "white",
              width: 45,
              height: 45,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default StatCard;