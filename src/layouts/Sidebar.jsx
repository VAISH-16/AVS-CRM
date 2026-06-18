import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";

export default function Sidebar({ drawerWidth }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menus = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: <DashboardIcon />,
    },
    {
      label: "Families",
      path: "/families",
      icon: <PeopleIcon />,
    },
    {
      label: "Reports",
      path: "/reports",
      icon: <AssessmentIcon />,
    },
    {
      label: "Settings",
      path: "/settings",
      icon: <SettingsIcon />,
    },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          bgcolor: "#0F766E",
          color: "#FFFFF0",
        },
      }}
    >
      {/* Logo Section */}
      <Toolbar sx={{ flexDirection: "column", alignItems: "flex-start", py: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: "1.125rem",
            letterSpacing: "-0.5px",
          }}
        >
          AVS Prosperity
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: "#C9A227",
            fontWeight: 500,
            fontSize: "0.75rem",
            mt: 0.5,
          }}
        >
          Financial Planning CRM
        </Typography>
      </Toolbar>

      {/* Navigation Menu */}
      <List sx={{ px: 1.5, mt: 1 }}>
        {menus.map((menu) => (
          <ListItemButton
            key={menu.path}
            onClick={() => navigate(menu.path)}
            selected={location.pathname === menu.path}
            sx={{
              borderRadius: 1.5,
              mb: 0.75,
              transition: "all 0.2s ease",
              color: "inherit",
              "&.Mui-selected": {
                bgcolor: "#C9A227",
                color: "#0F766E",
                fontWeight: 600,
                "&:hover": {
                  bgcolor: "#C9A227",
                  color: "#0F766E",
                },
              },
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: "inherit",
                minWidth: 40,
              }}
            >
              {menu.icon}
            </ListItemIcon>
            <ListItemText
              primary={menu.label}
              primaryTypographyProps={{
                fontSize: "0.9375rem",
                fontWeight: "inherit",
              }}
            />
          </ListItemButton>
        ))}
      </List>

      {/* Spacer */}
      <Box sx={{ flexGrow: 1 }} />

      {/* Stats Section */}
      <Box
        sx={{
          p: 2,
          borderTop: "1px solid rgba(255,255,255,0.15)",
          bgcolor: "rgba(0,0,0,0.1)",
          m: 1.5,
          borderRadius: 1.5,
        }}
      >
        <Box sx={{ mb: 1.5 }}>
          <Typography
            variant="caption"
            sx={{
              display: "block",
              color: "rgba(255,255,255,0.7)",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              mb: 0.5,
            }}
          >
            Quick Stats
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.9375rem",
              fontWeight: 500,
              mb: 1,
            }}
          >
            👨‍👩‍👧‍👦 Families: <span style={{ color: "#C9A227" }}>248</span>
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.9375rem",
              fontWeight: 500,
              mb: 1,
            }}
          >
            📋 Plans: <span style={{ color: "#C9A227" }}>112</span>
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.9375rem",
              fontWeight: 500,
            }}
          >
            ⏰ Due Reviews: <span style={{ color: "#FFB84D" }}>8</span>
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
}