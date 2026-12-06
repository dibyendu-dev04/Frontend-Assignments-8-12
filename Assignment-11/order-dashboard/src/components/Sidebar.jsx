
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      icon: <DashboardIcon />,
    },
    {
      name: "Orders",
      icon: <ShoppingCartIcon />,
    },
    {
      name: "Customers",
      icon: <PeopleIcon />,
    },
    {
      name: "Analytics",
      icon: <BarChartIcon />,
    },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 230,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: 230,
          boxSizing: "border-box",
          position: "relative",
          borderRight: "1px solid #eeeeee",
        },
      }}
    >
      <List sx={{ mt: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.name} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.name} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;
