import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { getAppointmentByDoctor } from "../../../Service/AppointmentService";

const defaultPatientData = [
  { month: "Jan", patients: 0 },
  { month: "Feb", patients: 0 },
  { month: "Mar", patients: 0 },
  { month: "Apr", patients: 0 },
  { month: "May", patients: 0 },
  { month: "Jun", patients: 0 },
  { month: "Jul", patients: 0 },
  { month: "Aug", patients: 0 },
  { month: "Sep", patients: 0 },
  { month: "Oct", patients: 0 },
  { month: "Nov", patients: 0 },
  { month: "Dec", patients: 0 },
];

const DoctorPatientsChart = () => {
  const user = useSelector((state: any) => state.user);
  const [patientData, setPatientData] = useState<any[]>(defaultPatientData);
  const [totalPatients, setTotalPatients] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!user?.profileId) return;

    setLoading(true);
    getAppointmentByDoctor(user.profileId)
      .then((appointments: any[]) => {
        if (Array.isArray(appointments)) {
          // 1. Calculate unique patients count
          const uniquePatients = new Set(appointments.map((app) => app.patientId));
          setTotalPatients(uniquePatients.size);

          // 2. Group appointments by month
          const monthlyCounts: { [key: string]: number } = {
            Jan: 0, Feb: 0, Mar: 0, Apr: 0, May: 0, Jun: 0,
            Jul: 0, Aug: 0, Sep: 0, Oct: 0, Nov: 0, Dec: 0
          };

          const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

          appointments.forEach((app) => {
            if (!app.appointmentTime) return;
            const date = new Date(app.appointmentTime);
            const monthName = monthNames[date.getMonth()];
            if (monthName in monthlyCounts) {
              monthlyCounts[monthName]++;
            }
          });

          const formattedData = monthNames.map((month) => ({
            month,
            patients: monthlyCounts[month]
          }));

          setPatientData(formattedData);
        }
      })
      .catch(() => {
        // handled silently
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user?.profileId]);

  return (
    <div
      style={{
        background: "#fff8f0",
        borderRadius: 24,
        padding: "24px 28px 16px",
        boxShadow: "0 4px 24px rgba(208, 120, 40, 0.07)",
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 4,
        }}
      >
        <div>
          <h3
            style={{
              margin: 0,
              fontSize: 17,
              fontWeight: 700,
              color: "#1a1a2e",
            }}
          >
            Patients
          </h3>
          <p style={{ margin: 0, fontSize: 12, color: "#aaa", marginTop: 2 }}>
            {new Date().getFullYear()}
          </p>
        </div>
        <p
          style={{
            margin: 0,
            fontSize: 36,
            fontWeight: 800,
            color: "#e07820",
            lineHeight: 1,
          }}
        >
          {loading ? "..." : totalPatients}
        </p>
      </div>

      {/* Chart */}
      <div style={{ height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={patientData}
            margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="patGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f4a056" stopOpacity={0.65} />
                <stop offset="95%" stopColor="#f4a056" stopOpacity={0.04} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: "#bbb" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(255,255,255,0.97)",
                border: "none",
                borderRadius: 10,
                fontSize: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
              }}
              itemStyle={{ color: "#e07820" }}
              formatter={(val) => [val, "patients"]}
            />
            <Area
              type="monotone"
              dataKey="patients"
              stroke="#e07820"
              strokeWidth={2.5}
              fill="url(#patGrad)"
              dot={false}
              activeDot={{ r: 5, fill: "#e07820", strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DoctorPatientsChart;
