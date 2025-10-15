import { Route, Routes } from "react-router-dom";

import MainLayout from "./Layout/main";

import Dashboard from "./Components/ProfilePage/Dashboard";
import { Container } from "@mui/material";

function App() {
  return (
    <>
      <Container maxWidth="lg">
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
          </Route>
        </Routes>
      </Container>
    </>
  );
}

export default App;
