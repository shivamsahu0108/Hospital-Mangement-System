import { useEffect, useState } from "react";
import { getPatientsByDoctorId } from "../../../Service/AppointmentService";
import { BloodGroupReverseMap } from "../../../Utility/extraUtility";
import type { Patient } from "../../../Interface/Patient";

const DoctorPatientsList = ({ profileId }: any) => {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    getPatientsByDoctorId(profileId)
      .then((res: any) => {
        console.log(res);
        setPatients(res);
      })
      .catch((err: any) => {
        console.log(err);
      });
  }, [profileId]);
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 24,
        padding: "24px 22px",
        boxShadow: "0 4px 24px rgba(220, 80, 100, 0.06)",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <h3
        style={{
          margin: "0 0 16px 0",
          fontSize: 17,
          fontWeight: 700,
          color: "#1a1a2e",
        }}
      >
        Patients
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {patients.map((p) => (
          <div
            key={p.id}
            style={{
              background: "#fff0f2",
              borderRadius: 14,
              padding: "12px 16px",
              border: "1.5px solid #ffd6dc",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              transition: "box-shadow 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLDivElement).style.boxShadow =
                "0 4px 14px rgba(220,80,100,0.15)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLDivElement).style.boxShadow = "none")
            }
          >
            {/* Left */}
            <div>
              <p
                style={{
                  margin: 0,
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#1a1a2e",
                }}
              >
                {p.name}
              </p>
              <p
                style={{ margin: 0, fontSize: 12, color: "#999", marginTop: 2 }}
              >
                {p.email}
              </p>
            </div>

            {/* Right */}
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  margin: 0,
                  fontSize: 13,
                  color: "#666",
                  fontWeight: 500,
                }}
              >
                {p.address}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: 12,
                  color: "#e05070",
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                Blood Group: {BloodGroupReverseMap[p.bloodGroup]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorPatientsList;
