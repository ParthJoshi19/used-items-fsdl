import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import RoleProtectedRoute from "../components/RoleProtectedRoute";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ItemDetailsPage from "../pages/ItemDetailsPage";
import SearchResultsPage from "../pages/SearchResultsPage";

import Dashboard from "../pages/Dashboard";
import AppointmentsPage from "../pages/AppointmentsPage";
import FavoritesPage from "../pages/FavoritesPage";
import ProfilePage from "../pages/ProfilePage";

import SellerDashboard from "../pages/SellerDashboard";
import AddItemPage from "../pages/AddItemPage";
import ManageItemsPage from "../pages/ManageItemsPage";
import SellerAppointmentsPage from "../pages/SellerAppointmentsPage";

import AdminDashboard from "../pages/AdminDashboard";
import ManageUsersPage from "../pages/ManageUsersPage";
import ManageListingsPage from "../pages/ManageListingsPage";
import ManageAppointmentsPage from "../pages/ManageAppointmentsPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/items/:id" element={<ItemDetailsPage />} />
      <Route path="/search" element={<SearchResultsPage />} />

      <Route
        path="/buyer/dashboard"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["buyer"]}>
              <Dashboard />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/appointments"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["buyer"]}>
              <AppointmentsPage />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/favorites"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["buyer"]}>
              <FavoritesPage />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/profile"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["buyer"]}>
              <ProfilePage />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/seller/dashboard"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["seller"]}>
              <SellerDashboard />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/seller/items/add"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["seller"]}>
              <AddItemPage />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/seller/items"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["seller"]}>
              <ManageItemsPage />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/seller/appointments"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["seller"]}>
              <SellerAppointmentsPage />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["admin"]}>
              <ManageUsersPage />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/listings"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["admin"]}>
              <ManageListingsPage />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/appointments"
        element={
          <ProtectedRoute>
            <RoleProtectedRoute allowedRoles={["admin"]}>
              <ManageAppointmentsPage />
            </RoleProtectedRoute>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
