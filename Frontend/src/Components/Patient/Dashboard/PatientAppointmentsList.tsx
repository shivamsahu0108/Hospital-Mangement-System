import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { IconCalendarEvent, IconClock } from "@tabler/icons-react";
import { getAppointmentByPatient } from "../../../Service/AppointmentService";
import { showDate, showTime } from "../../../Utility/DateUtility";

interface Appointment {
  id?: number;
  doctorName?: string;
  doctor?: string;
  reason?: string;
  type?: string;
  appointmentDate?: string;
  date?: string;
  appointmentTime?: string;
  time?: string;
}

const PatientAppointmentsList = () => {
  const user: any = useSelector((state: any) => state.user);
  const patientId = user?.id ?? user?.sub ?? user?.userId;

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    getAppointmentByPatient(patientId)
      .then((data: any) => {
        const list = Array.isArray(data)
          ? data
          : (data?.appointments ?? data?.data ?? []);
        setAppointments(list);
      })
      .catch(() => setAppointments([]))
      .finally(() => setLoading(false));
  }, [patientId]);

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 24,
        padding: "24px 22px",
        boxShadow: "0 4px 24px rgba(59, 91, 219, 0.06)",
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
        Appointments
      </h3>

      {loading ? (
        <p style={{ color: "#aaa", fontSize: 13 }}>Loading...</p>
      ) : appointments.length === 0 ? (
        <p style={{ color: "#aaa", fontSize: 13 }}>No appointments found.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {appointments.map((appt, idx) => {
            const doctorName = appt.doctorName ?? appt.doctor ?? "Doctor";
            const reason = appt.reason ?? appt.type ?? "";
            const date = appt.appointmentDate ?? appt.date ?? "";
            const time = appt.appointmentTime ?? appt.time ?? "";
            return (
              <div
                key={appt.id ?? idx}
                style={{
                  background: "#eef2ff",
                  borderRadius: 14,
                  padding: "12px 16px",
                  border: "1.5px solid #d6deff",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "box-shadow 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 4px 14px rgba(59,91,219,0.14)")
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
                    {doctorName}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 12,
                      color: "#888",
                      marginTop: 2,
                    }}
                  >
                    {reason}
                  </p>
                </div>

                {/* Right */}
                <div style={{ textAlign: "right" }}>
                  {time && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        justifyContent: "flex-end",
                        marginBottom: 3,
                      }}
                    >
                      <IconCalendarEvent size={12} color="#5c7cfa" />
                      <span
                        style={{
                          fontSize: 12,
                          color: "#5c7cfa",
                          fontWeight: 600,
                        }}
                      >
                        {showDate(time)}
                      </span>
                    </div>
                  )}
                  {time && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        justifyContent: "flex-end",
                      }}
                    >
                      <IconClock size={12} color="#888" />
                      <span
                        style={{ fontSize: 12, color: "#888", fontWeight: 500 }}
                      >
                        {showTime(time)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PatientAppointmentsList;
