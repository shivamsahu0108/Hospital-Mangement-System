import React from "react";
import Sidebar from "../Components/Sidebar/Sidebar";
import Header from "../Components/Header/Header";
import { Outlet } from "react-router-dom";

const AdminDashboard = () => {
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

export default AdminDashboard;
