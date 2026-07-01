import Sidebar from "../Components/Admin/Sidebar/Sidebar";
import Header from "../Components/Header/Header";
import { Outlet } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <>
      <div className="flex h-screen w-full overflow-hidden bg-slate-50">
        <div className="shrink-0 h-full">
          <Sidebar />
        </div>

        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <div className="shrink-0">
            <Header />
          </div>
          <main className="flex-1 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
