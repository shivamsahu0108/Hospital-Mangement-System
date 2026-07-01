import { useEffect, useState } from "react";
import { getAllPatients } from "../../../Service/PatientProfileService";
import { BloodGroupReverseMap } from "../../../Utility/extraUtility";

interface Patient {
  id: number;
  name: string;
  email: string;
  address: string;
  bloodGroup: string;
}

// ─── Patient Card ─────────────────────────────────────────────────────────────

const PatientCard = ({ patient }: { patient: Patient }) => (
  <div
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
        {patient.name}
      </p>
      <p style={{ margin: 0, fontSize: 12, color: "#888", marginTop: 2 }}>
        {patient.email}
      </p>
    </div>

    {/* Right */}
    <div style={{ textAlign: "right" }}>
      <p style={{ margin: 0, fontSize: 13, color: "#555", fontWeight: 500 }}>
        {patient.address}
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
        Blood Group: {BloodGroupReverseMap[patient.bloodGroup]}
      </p>
    </div>
  </div>
);

// ─── PatientsList ─────────────────────────────────────────────────────────────

const PatientsList = () => {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    getAllPatients()
      .then((res: any) => {
        const data = Array.isArray(res) ? res : (res?.data ?? []);
        const mapped = data.slice(0, 5).map((p: any) => {
          const rawName =
            p.name ??
            p.fullName ??
            (p.firstName
              ? `${p.firstName} ${p.lastName || ""}`.trim()
              : null) ??
            (p.user?.firstName
              ? `${p.user.firstName} ${p.user.lastName || ""}`.trim()
              : null);
          return {
            id: p.id ?? p.user?.id ?? Math.random(),
            name: rawName || "Unknown",
            email: p.email ?? p.user?.email ?? "No email",
            address: p.address ?? "Unknown",
            bloodGroup: p.bloodGroup ?? p.user?.bloodGroup ?? "N/A",
          };
        });
        setPatients(mapped);
      })
      .catch(() => console.error("Failed to load patients"));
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
        Patients
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {patients.map((p) => (
          <PatientCard key={p.id} patient={p} />
        ))}
      </div>
    </div>
  );
};

export default PatientsList;
