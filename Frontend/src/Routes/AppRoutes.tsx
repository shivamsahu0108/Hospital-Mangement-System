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
import NotFoundPage from "../notFoundPage";
import Medicine from "../Components/Admin/Medicine/Medicine";
import AdminMedicinePage from "../Pages/Admin/AdminMedicinePage";
import AdminInventoryPage from "../Pages/Admin/AdminInventoryPage";
import AdminSalesPage from "../Pages/Admin/AdminSalesPage";
import AdminPatientPage from "../Pages/Admin/AdminPatientPage";
import AdminDoctorPage from "../Pages/Admin/AdminDoctorPage";
import AdminDashboardPage from "../Pages/Admin/AdminDashboardPage";
import DoctorDashboardPage from "../Pages/Doctor/DoctorDashboardPage";
import PatientDashboardPage from "../Pages/Patient/DoctorDashboardPage";
import DoctorPatientsChart from "../Components/Doctor/Dashboard/DoctorPatientsChart";
import DoctorPatientPage from "../Pages/Patient/DoctorPatientPage";
import DoctorPharmacyPage from "../Pages/Doctor/DoctorPharmacyPage";
import HomePage from "../Pages/HomePage";

const AppRoutes = () => {
  return (
    <div className="w-full h-full">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />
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
            path="/admin"
            element={
              <ProdectedRoutes>
                <AdminDashboard />
              </ProdectedRoutes>
            }
          >
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="medicine" element={<AdminMedicinePage />} />
            <Route path="doctors" element={<AdminDoctorPage />} />
            <Route path="patients" element={<AdminPatientPage />} />
            <Route path="inventory" element={<AdminInventoryPage />} />
            <Route path="sales" element={<AdminSalesPage />} />
          </Route>
          <Route
            path="/patient"
            element={
              <ProdectedRoutes>
                <PatientDashboard />
              </ProdectedRoutes>
            }
          >
            <Route path="dashboard" element={<PatientDashboardPage />} />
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
            <Route path="dashboard" element={<DoctorDashboardPage />} />
            <Route path="profile" element={<DoctorProfilePage />} />
            <Route path="profile/edit" element={<DoctorEditProfilePage />} />
            <Route path="patients" element={<DoctorPatientPage />} />
            <Route path="appointments" element={<DoctorAppointmentPage />} />
            <Route
              path="appointments/:id"
              element={<AppointmentDetailPage />}
            />
            <Route path="pharmacy" element={<DoctorPharmacyPage />} />
          </Route>
          <Route path="*" element={
            
            <NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default AppRoutes;
