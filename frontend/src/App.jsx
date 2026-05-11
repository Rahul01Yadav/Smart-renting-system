import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard.jsx";
import Tenants from "../pages/Tenants.jsx";
import AddTenant from "../pages/AddTenant";
import ProtectedRoute from "../components/ProtectedRoute.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register";
import AddApartment from "../pages/AddApartment";
import ApartmentView from "../pages/ApartmentView";
import ApartmentTenants from "../pages/ApartmentTenants";
import TenantDetails from "../pages/TenantDetails";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route
  path="/apartment/:id/tenants"
  element={
    <ProtectedRoute>
      <Tenants />
    </ProtectedRoute>
  }
/>

        <Route path="/add-tenant/:apartmentId" element={
  <ProtectedRoute>
    <AddTenant />
  </ProtectedRoute>
} />
        <Route
          path="/add-apartment"
          element={
            <ProtectedRoute>
              <AddApartment />
            </ProtectedRoute>
          }
        />
        <Route path="/apartment/:id" element={<ApartmentView />} />
        <Route
  path="/apartment/:id/tenants"
  element={<ApartmentView />}
/>
<Route
  path="/tenant/:id"
  element={
    <ProtectedRoute>
      <TenantDetails />
    </ProtectedRoute>
  }
/>
<Route
  path="/apartment/:id/tenants"
  element={
    <ProtectedRoute>
      <ApartmentTenants />
    </ProtectedRoute>
  }
/>
      </Routes>

    </BrowserRouter>
  );
}