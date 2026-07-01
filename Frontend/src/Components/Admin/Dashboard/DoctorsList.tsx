import { useEffect, useState } from "react";
import { getAllDoctors } from "../../../Service/DoctorProfileService";

interface Doctor {
  id: number;
  name: string;
  email: string;
  city: string;
  specialization: string;
}

// ─── Doctor Card ──────────────────────────────────────────────────────────────

const DoctorCard = ({ doctor }: { doctor: Doctor }) => (
  <div 
    className="bg-amber-100 px-4 py-4 rounded-2xl"  
    style={{
      background: "#f5ede0",
      borderRadius: 14,
      padding: "13px 16px",
      borderLeft: "4px solid #d4733a",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      transition: "box-shadow 0.2s",
    }}
  >
    {/* Left */}
    <div>
      <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: "#1a1a2e" }}>
        {doctor.name}
      </p>
      <p style={{ margin: 0, fontSize: 12, color: "#888", marginTop: 2 }}>
        {doctor.email}
      </p>
    </div>

    {/* Right */}
    <div style={{ textAlign: "right" }}>
      <p style={{ margin: 0, fontSize: 13, color: "#555", fontWeight: 500 }}>
        {doctor.city}
      </p>
      <p
        style={{
          margin: 0,
          fontSize: 12,
          color: "#a05a2c",
          fontWeight: 600,
          marginTop: 2,
        }}
      >
        {doctor.specialization}
      </p>
    </div>
  </div>
);

// ─── DoctorsList ──────────────────────────────────────────────────────────────

const DoctorsList = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    getAllDoctors()
      .then((res: any) => {
        const data = Array.isArray(res) ? res : res?.data ?? [];
        const mapped = data.slice(0, 5).map((d: any) => {
          const rawName = d.name ?? d.fullName ?? (d.firstName ? `${d.firstName} ${d.lastName || ""}`.trim() : null) ?? (d.user?.firstName ? `${d.user.firstName} ${d.user.lastName || ""}`.trim() : null);
          return {
            id: d.id ?? d.user?.id ?? Math.random(),
            name: rawName ? `Dr. ${rawName}` : "Unknown Doctor",
            email: d.email ?? d.user?.email ?? "No email",
            city: d.address ?? "India",
            specialization: d.specialization ?? d.user?.specialization ?? d.department ?? "Specialist",
          };
        });
        setDoctors(mapped);
      })
      .catch(() => console.error("Failed to load doctors"));
  }, []);

  return (
    <div className="bg-amber-50 px-4 py-4 rounded-2xl border border-amber-100 shadow-sm">
      <h3
        style={{
          margin: "0 0 14px 0",
          fontSize: 20,
          fontWeight: 800,
          color: "#1a1a2e",
          letterSpacing: "-0.3px",
        }}
      >
        Doctors
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {doctors.map((d) => (
          <DoctorCard key={d.id} doctor={d} />
        ))}
      </div>
    </div>
  );
};

export default DoctorsList;
