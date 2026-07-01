import DoctorWelcomeCard from "./DoctorWelcomeCard";
import DoctorAppointmentsChart from "./DoctorAppointmentsChart";
import DoctorDiseaseDistribution from "./DoctorDiseaseDistribution";
import DoctorPatientsChart from "./DoctorPatientsChart";
import DoctorPatientsList from "./DoctorPatientsList";
import DoctorTodaysAppointments from "./DoctorTodaysAppointments";
import { useSelector } from "react-redux";

const Dashboard = () => {
  const user: any = useSelector((state: any) => state.user);
  const profileId = user.profileId;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        padding: "4px 0",
      }}
    >
      {/* ── Row 1: Welcome card + Appointments chart ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          alignItems: "stretch",
        }}
      >
        <DoctorWelcomeCard profileId={profileId} />
        <DoctorAppointmentsChart profileId={profileId} />
      </div>

      {/* ── Row 2: Disease Distribution + Patients chart ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.6fr",
          gap: 20,
          alignItems: "stretch",
        }}
      >
        <DoctorDiseaseDistribution profileId={profileId} />
        <DoctorPatientsChart />
      </div>

      {/* ── Row 3: Patients list + Today's Appointments ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          alignItems: "start",
        }}
      >
        <DoctorPatientsList profileId={profileId} />
        <DoctorTodaysAppointments />
      </div>
    </div>
  );
};

export default Dashboard;
