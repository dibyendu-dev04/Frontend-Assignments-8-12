
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

function Header() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "#ffffff",
        color: "#222222",
        borderBottom: "1px solid #eeeeee",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight="bold">
          Order Management
        </Typography>

        <Box display="flex" alignItems="center" gap={2}>
          <NotificationsIcon />

          <Avatar sx={{ bgcolor: "#3949ab" }}>
            A
          </Avatar>

          <Typography>Admin</Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
