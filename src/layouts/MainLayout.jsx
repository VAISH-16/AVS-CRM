import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

const drawerWidth = 260;

export default function MainLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      <Header drawerWidth={drawerWidth} />

      <Sidebar drawerWidth={drawerWidth} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
          bgcolor: "#FAF9F6",
          mt: "72px",
          ml: `${drawerWidth}px`,
          p: 3,
        }}
      >
        <Outlet />

        <Footer />
      </Box>
    </Box>
  );
}