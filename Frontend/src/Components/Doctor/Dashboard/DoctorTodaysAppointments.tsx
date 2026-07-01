import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { IconClock } from "@tabler/icons-react";
import { getTodayAppointments } from "../../../Service/AppointmentService";

interface Appointment {
  id?: number;
  patientName?: string;
  patient?: string;
  appointmentTime?: string;
  time?: string;
  reason?: string;
  type?: string;
  doctorId?: number;
  doctorName?: string;
}

const DoctorTodaysAppointments = () => {
  const user: any = useSelector((state: any) => state.user);
  const doctorId = user?.id ?? user?.sub ?? user?.userId;

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTodayAppointments()
      .then((data: any) => {
        const list: Appointment[] = Array.isArray(data)
          ? data
          : data?.appointments ?? data?.data ?? [];
        // Filter by doctor if doctorId is available
        const filtered = doctorId
          ? list.filter(
              (a) =>
                a.doctorId === doctorId ||
                a.doctorId === Number(doctorId)
            )
          : list;
        setAppointments(filtered);
      })
      .catch(() => setAppointments([]))
      .finally(() => setLoading(false));
  }, [doctorId]);

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 24,
        padding: "24px 22px",
        boxShadow: "0 4px 24px rgba(108, 79, 194, 0.06)",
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
        Today's Appointments
      </h3>

      {loading ? (
        <p style={{ color: "#aaa", fontSize: 13 }}>Loading...</p>
      ) : appointments.length === 0 ? (
        <p style={{ color: "#aaa", fontSize: 13 }}>No appointments today.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {appointments.map((appt, idx) => {
            const patientName = appt.patientName ?? appt.patient ?? "Patient";
            const time = appt.appointmentTime ?? appt.time ?? "";
            const reason = appt.reason ?? appt.type ?? "";
            return (
              <div
                key={appt.id ?? idx}
                style={{
                  background: "#f0eeff",
                  borderRadius: 14,
                  padding: "12px 16px",
                  border: "1.5px solid #ddd8f8",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "box-shadow 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 4px 14px rgba(108,79,194,0.15)")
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
                    {patientName}
                  </p>
                  <p
                    style={{ margin: 0, fontSize: 12, color: "#888", marginTop: 2 }}
                  >
                    {reason}
                  </p>
                </div>

                {/* Right: time */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <IconClock size={13} color="#7c6fd4" />
                  <span
                    style={{
                      fontSize: 13,
                      color: "#7c6fd4",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DoctorTodaysAppointments;
