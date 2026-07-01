import PatientWelcomeCard from "./PatientWelcomeCard";
import PatientVisitsChart from "./PatientVisitsChart";
import PatientDiseaseDistribution from "./PatientDiseaseDistribution";
import PatientAppointmentsList from "./PatientAppointmentsList";
import PatientMedicationsList from "./PatientMedicationsList";

const Dashboard = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        padding: "4px 0",
      }}
    >
      {/* ── Row 1: Welcome card + Visits chart ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          alignItems: "stretch",
        }}
      >
        <PatientWelcomeCard />
        <PatientVisitsChart />
      </div>

      {/* ── Row 2: Disease Distribution | Appointments | Medications ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
          alignItems: "start",
        }}
      >
        <PatientDiseaseDistribution />
        <PatientAppointmentsList />
        <PatientMedicationsList />
      </div>
    </div>
  );
};

export default Dashboard;