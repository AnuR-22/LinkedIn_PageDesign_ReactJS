import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar/navbar";

export default function MainLayout() {
  return (
    <Box>
      <Navbar />
      <Outlet />
    </Box>
  );
}
