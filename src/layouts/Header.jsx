import {
  AppBar,
  Toolbar,
  TextField,
  IconButton,
  Avatar,
  Typography,
  Box,
  Tooltip,
  Badge,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import HelpIcon from "@mui/icons-material/Help";

export default function Header({ drawerWidth }) {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "#FFFFFF",
        color: "#1F2937",
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        height: "72px",
        justifyContent: "center",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar sx={{ px: 3 }}>
        {/* Search Bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "#FAF9F6",
            borderRadius: 1.5,
            px: 2,
            py: 0.75,
            width: 380,
          }}
        >
          <SearchIcon sx={{ color: "#9CA3AF", mr: 1.5, fontSize: 20 }} />
          <TextField
            size="small"
            placeholder="Search Family, Member, PAN..."
            variant="standard"
            InputProps={{ disableUnderline: true }}
            sx={{
              width: "100%",
              "& .MuiInputBase-input": {
                fontSize: "0.875rem",
                color: "#6B7280",
              },
              "& .MuiInputBase-input::placeholder": {
                color: "#9CA3AF",
                opacity: 1,
              },
            }}
          />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Right Section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          {/* Help Icon */}
          <Tooltip title="Help & Support">
            <IconButton
              size="small"
              sx={{
                color: "#6B7280",
                "&:hover": { color: "#0F766E", bgcolor: "#F3F4F6" },
              }}
            >
              <HelpIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton
              size="small"
              sx={{
                color: "#6B7280",
                "&:hover": { color: "#0F766E", bgcolor: "#F3F4F6" },
              }}
            >
              <Badge badgeContent={3} color="error">
                <NotificationsIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Divider */}
          <Box sx={{ width: 1, height: 24, bgcolor: "#E5E7EB", mx: 1.5 }} />

          {/* User Profile */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Tooltip title="Profile Settings">
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: "#0F766E",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  "&:hover": { bgcolor: "#164E48" },
                }}
              >
                V
              </Avatar>
            </Tooltip>
            <Box>
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "#1F2937",
                  lineHeight: 1.2,
                }}
              >
                Vaishnavi
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.75rem",
                  color: "#6B7280",
                  lineHeight: 1.2,
                }}
              >
                Financial Advisor
              </Typography>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}