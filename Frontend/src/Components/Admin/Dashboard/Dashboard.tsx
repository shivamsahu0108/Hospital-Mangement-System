import TopCharts from "./TopCharts";
import DiseaseDistribution from "./DiseaseDistribution";
import TodaysAppointments from "./TodaysAppointments";
import MedicinesCard from "./MedicinesCard";
import PatientsList from "./PatientsList";
import DoctorsList from "./DoctorsList";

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
      {/* ── Row 1: Top Stat Cards with Area Charts ── */}
      <TopCharts />

      {/* ── Row 2: Disease Distribution | Appointments | Medicines ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
          alignItems: "start",
        }}
      >
        <DiseaseDistribution />
        <TodaysAppointments />
        <MedicinesCard />
      </div>

      {/* ── Row 3: Patients list | Doctors list ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          alignItems: "start",
        }}
      >
        <PatientsList />
        <DoctorsList />
      </div>
    </div>
  );
};

export default Dashboard;