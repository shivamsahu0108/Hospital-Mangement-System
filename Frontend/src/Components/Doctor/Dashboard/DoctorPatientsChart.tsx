import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

const patientData = [
  { month: "Jan", patients: 3 },
  { month: "Feb", patients: 5 },
  { month: "Mar", patients: 4 },
  { month: "Apr", patients: 7 },
  { month: "May", patients: 5 },
  { month: "Jun", patients: 9 },
  { month: "Jul", patients: 6 },
  { month: "Aug", patients: 6 },
  { month: "Sep", patients: 11 },
  { month: "Oct", patients: 8 },
  { month: "Nov", patients: 14 },
  { month: "Dec", patients: 13 },
];

const DoctorPatientsChart = () => {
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
            2025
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
          105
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
