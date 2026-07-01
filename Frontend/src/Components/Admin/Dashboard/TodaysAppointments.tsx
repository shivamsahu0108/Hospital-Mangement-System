import { useEffect, useState } from "react";
import { IconClock } from "@tabler/icons-react";
import { getTodayAppointments } from "../../../Service/AppointmentService";
import { dateAndTime, showTime } from "../../../Utility/DateUtility";

interface Appointment {
  id: number;
  patientName?: string;
  patient?: string;
  doctorName?: string;
  doctor?: string;
  appointmentTime?: string;
  time?: string;
  reason?: string;
  type?: string;
}

const TodaysAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTodayAppointments()
      .then((data: any) => {
        const list = Array.isArray(data)
          ? data
          : (data?.appointments ?? data?.data ?? []);
        setAppointments(list);
      })
      .catch(() => setAppointments([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div
      style={{
        background: "#f5f4ff",
        borderRadius: 20,
        padding: "24px 20px",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <h3
        style={{
          margin: 0,
          marginBottom: 16,
          fontSize: 17,
          fontWeight: 700,
          color: "#222",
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
            const patientName = appt.patientName ?? appt.patient ?? "";
            const doctorName = appt.doctorName ?? appt.doctor ?? "";
            const time = appt.appointmentTime ?? appt.time ?? "";
            const reason = appt.reason ?? appt.type ?? "";
            return (
              <div
                key={appt.id ?? idx}
                style={{
                  background: "lightblue",
                  borderRadius: 14,
                  padding: "13px 16px",

                  borderLeft: "4px solid #2076c6",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "box-shadow 0.2s",
                }}
              >
                {/* Left side */}
                <div>
                  {patientName && (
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
                  )}
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      color: "#666",
                      marginTop: patientName ? 2 : 0,
                    }}
                  >
                    Dr. {doctorName}
                  </p>
                </div>

                {/* Right side */}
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
                      <IconClock size={13} color="#7c6fd4" />
                      <span
                        style={{
                          fontSize: 13,
                          color: "#7c6fd4",
                          fontWeight: 600,
                        }}
                      >
                        {showTime(time)}
                      </span>
                    </div>
                  )}
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      color: "#888",
                      fontWeight: 500,
                    }}
                  >
                    {reason}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TodaysAppointments;
