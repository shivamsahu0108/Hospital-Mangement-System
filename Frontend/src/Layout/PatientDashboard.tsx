import Header from "../Components/Header/Header";
import Sidebar from "../Components/Patient/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";

const PatientDashboard = () => {
  return (
    <>
      <Sidebar />
      <div className="w-full ">
        <Header />
        <Outlet />
      </div>
    </>
  );
};

export default PatientDashboard;
