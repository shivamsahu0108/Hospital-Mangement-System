import { BrowserRouter, Route, Routes } from "react-router-dom";
import Random from "./random";
import AdminDashboard from "../Layout/AdminDashboard";
import LoginPage from "../Pages/LoginPage";
import RegisterPage from "../Pages/RegisterPage";
import PublicRoutes from "./PublicRoutes";
import ProdectedRoutes from "./ProdectedRoutes";
import PatientDashboard from "../Layout/PatientDashboard";
import PatientProfilePage from "../Pages/Patient/PatientProfilePage";
import EditProfilePage from "../Pages/Patient/EditProfilePage";
import DoctorDashboard from "../Layout/DoctorDashboard";
import DoctorProfilePage from "../Pages/Doctor/DoctorProfilePage";
import DoctorEditProfilePage from "../Pages/Doctor/DoctorEditProfilePage";
import DoctorAppointmentPage from "../Pages/Doctor/DoctorAppointmentPage";
import AppointmentDetailPage from "../Pages/Doctor/AppointmentDetailPage";
import PatientAppointmentPage from "../Pages/Patient/PatientAppointmentPage";


const AppRoutes = () => {
  return (
    <div className="w-full h-full">
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoutes>
                <LoginPage />
              </PublicRoutes>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoutes>
                <RegisterPage />
              </PublicRoutes>
            }
          />
          <Route
            path="/"
            element={
              <ProdectedRoutes>
                <AdminDashboard />
              </ProdectedRoutes>
            }
          >
            <Route path="/dashboard" element={<Random />} />
            <Route path="/doctors" element={<Random />} />
            <Route path="/patients" element={<Random />} />
            <Route path="/appointments" element={<Random />} />
            <Route path="/pharmacy" element={<Random />} />
          </Route>
          <Route
            path="/patient"
            element={
              <ProdectedRoutes>
                <PatientDashboard />
              </ProdectedRoutes>
            }
          >
            <Route path="dashboard" element={<Random />} />
            <Route path="profile" element={<PatientProfilePage />} />
            <Route path="profile/edit" element={<EditProfilePage />} />
            <Route path="appointments" element={<PatientAppointmentPage />} />
          </Route>
          <Route
            path="/doctor"
            element={
              <ProdectedRoutes>
                <DoctorDashboard />
              </ProdectedRoutes>
            }
          >
            <Route path="dashboard" element={<Random />} />
            <Route path="profile" element={<DoctorProfilePage />} />
            <Route path="profile/edit" element={<DoctorEditProfilePage />} />
            <Route path="patients" element={<Random />} />
            <Route path="appointments" element={<DoctorAppointmentPage />} />
            <Route path="appointments/:id" element={<AppointmentDetailPage />} />
            <Route path="pharmacy" element={<Random />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default AppRoutes;
