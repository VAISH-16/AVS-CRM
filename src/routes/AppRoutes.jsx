import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Dashboard from "../modules/dashboard/Dashboard";

import FamilyList from "../modules/family/FamilyList";
import AddFamily from "../modules/family/AddFamily";
import FamilyProfile from "../modules/family/FamilyProfile";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<MainLayout />}
        >
          <Route
            index
            element={<Navigate to="/dashboard" />}
          />

          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          <Route
            path="families"
            element={<FamilyList />}
          />

          <Route
            path="families/add"
            element={<AddFamily />}
          />

          <Route
            path="families/:id"
            element={<FamilyProfile />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}