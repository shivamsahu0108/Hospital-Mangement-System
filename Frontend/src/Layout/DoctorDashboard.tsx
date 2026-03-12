import Header from "../Components/Header/Header";
import Sidebar from "../Components/Doctor/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";

const DoctorDashboard = () => {
  return (
    <>
      <Sidebar />
      <div className="w-full">
        <Header />
        <Outlet />
      </div>
    </>
  );
};

export default DoctorDashboard;
