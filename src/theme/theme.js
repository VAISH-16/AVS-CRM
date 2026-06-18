import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0F766E",
    },

    secondary: {
      main: "#C9A227",
    },

    background: {
      default: "#FAF9F6",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#1F2937",
      secondary: "#6B7280",
    },

    success: {
      main: "#10B981",
    },

    warning: {
      main: "#F59E0B",
    },

    error: {
      main: "#EF4444",
    },
  },

  shape: {
    borderRadius: 12,
  },

  typography: {
    fontFamily: "Poppins, sans-serif",
  },
});

export default theme;