import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getMedicinesConsumedByPatientId } from "../../../Service/AppointmentService";

interface Medication {
  id?: number;
  name?: string;
  medicineName?: string;
  company?: string;
  manufacturer?: string;
  dosage?: string;
  dose?: string;
}

const PatientMedicationsList = () => {
  const user: any = useSelector((state: any) => state.user);
  const patientId = user?.id ?? user?.sub ?? user?.userId;

  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    getMedicinesConsumedByPatientId(patientId)
      .then((data: any) => {
        const list = Array.isArray(data) ? data : data?.medicines ?? data?.data ?? [];
        setMedications(list);
      })
      .catch(() => setMedications([]))
      .finally(() => setLoading(false));
  }, [patientId]);

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 24,
        padding: "24px 22px",
        boxShadow: "0 4px 24px rgba(208, 120, 40, 0.07)",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <h3 style={{ margin: "0 0 16px 0", fontSize: 17, fontWeight: 700, color: "#1a1a2e" }}>
        Medications
      </h3>

      {loading ? (
        <p style={{ color: "#aaa", fontSize: 13 }}>Loading...</p>
      ) : medications.length === 0 ? (
        <p style={{ color: "#aaa", fontSize: 13 }}>No medications found.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {medications.map((med, idx) => {
            const name = med.medicineName ?? med.name ?? "Unknown";
            const company = med.manufacturer ?? med.company ?? "";
            const dosage = med.dosage ?? med.dose ?? "";
            return (
              <div
                key={med.id ?? idx}
                style={{
                  background: "#fff6ee",
                  borderRadius: 14,
                  padding: "12px 16px",
                  borderLeft: "4px solid #e07820",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "box-shadow 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 14px rgba(224,120,32,0.15)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.boxShadow = "none")
                }
              >
                {/* Left */}
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: "#1a1a2e" }}>
                    {name}
                  </p>
                  <p style={{ margin: 0, fontSize: 12, color: "#999", marginTop: 2 }}>
                    {company}
                  </p>
                </div>

                {/* Right: dosage */}
                {dosage && (
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#e07820",
                      background: "#fde8c8",
                      borderRadius: 8,
                      padding: "3px 10px",
                    }}
                  >
                    {dosage}mg  
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PatientMedicationsList;
