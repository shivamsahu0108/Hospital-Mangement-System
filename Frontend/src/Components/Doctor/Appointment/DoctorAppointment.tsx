import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  getAppointmentByDoctor,
  updateAppointment,
  completeAppointment,
} from "../../../Service/AppointmentService";

import {
  errorNotification,
  successNotification,
} from "../../../Utility/NotificationUtil";
import DoctorAppointmentTable from "./DoctorAppointmentTable";

const DoctorAppointment = () => {
  const user = useSelector((state: any) => state.user);
  const [loading, setLoading] = useState<boolean>(false);
  const [appointments, setAppointments] = useState<any[]>([]);

  const fetchAppointments = () => {
    setLoading(true);
    getAppointmentByDoctor(user?.profileId || user?.id)
      .then((data) => {
        setAppointments(data);
      })
      .catch((err) => {
        errorNotification(err.response?.data?.message || "Failed to get appointments");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAppointments();
  }, [user.profileId]);

  const handleStatusUpdate = async (id: string, status: string) => {
    setLoading(true);
    const serviceCall = status === "COMPLETED" 
      ? completeAppointment(id) 
      : updateAppointment(id, { status });

    serviceCall
      .then(() => {
        successNotification(`Appointment ${status.toLowerCase()} successfully`);
        fetchAppointments();
      })
      .catch((err) => {
        errorNotification(err.response?.data?.message || `Failed to ${status.toLowerCase()} appointment`);
        setLoading(false);
      });
  };


  return (
    <div className="flex flex-col gap-6 p-2 md:p-6 w-full h-full bg-slate-50/30">
      <div className="mb-2">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Manage Appointments</h1>
        <p className="text-slate-500 mt-1">Review and manage your patient consultations and schedule.</p>
      </div>

      <DoctorAppointmentTable
        appointments={appointments}
        loading={loading}
        onRefresh={fetchAppointments}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  );
};

export default DoctorAppointment;
