import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from "recharts";
import { countAppointmentByDoctor } from "../../../Service/AppointmentService";

// ─── Helper: ensure all 12 months are present on the chart ───────────────────
const ALL_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const fillAllMonths = (
  arr: { v: number; label?: string }[],
): { v: number; label: string; fullLabel: string }[] => {
  return ALL_MONTHS.map((month) => {
    const found = arr.find(
      (item) => item.label === month || item.label === month.slice(0, 3),
    );
    return {
      label: month.slice(0, 3), // short name for x-axis
      fullLabel: month, // full name for tooltip
      v: found ? found.v : 0,
    };
  });
};

// Generate last 7 days with real dates
const generateLast7Days = (values: number[]) => {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      date: d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      v: values[i] ?? 0,
    };
  });
};

const DEFAULT_VALUES = [30, 48, 38, 65, 45, 72, 55];

const DoctorAppointmentsChart = ({ profileId }: any) => {
  const user: any = useSelector((state: any) => state.user);
  const doctorId = user?.id ?? user?.sub ?? user?.userId;

  const [totalCount, setTotalCount] = useState<number | string>("—");
  const [appointmentData, setAppointmentData] = useState<any[]>(() => generateLast7Days(DEFAULT_VALUES));

  useEffect(() => {
    if (!profileId) return;
    countAppointmentByDoctor(profileId)
      .then((data: any) => {
        let count: number | string = "—";
        if (typeof data === "number") {
          count = data;
        } else if (Array.isArray(data)) {
          count = data.reduce(
            (sum: number, item: any) => sum + (item.count ?? item.value ?? 0),
            0,
          );
          if (data.length > 0) {
            const chartData = data.map((item: any) => ({
              label: item.month ?? item.date ?? "Unknown",
              v: item.count ?? item.value ?? 0
            }));
            setAppointmentData(fillAllMonths(chartData));
          }
        } else if (data !== null && typeof data === "object") {
          count = data.count ?? data.total ?? "—";
        }
        setTotalCount(count);
      })
      .catch(() => setTotalCount("—"));
  }, [profileId]);

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 24,
        padding: "24px 28px 16px",
        boxShadow: "0 4px 24px rgba(108, 79, 194, 0.07)",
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
            Appointments
          </h3>
          <p style={{ margin: 0, fontSize: 12, color: "#aaa", marginTop: 2 }}>
            Total visits
          </p>
        </div>
        <p
          style={{
            margin: 0,
            fontSize: 36,
            fontWeight: 800,
            color: "#7c6fd4",
            lineHeight: 1,
          }}
        >
          {totalCount}
        </p>
      </div>

      {/* Chart */}
      <div style={{ height: 130, minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={appointmentData}
            margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="apptGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9b87e8" stopOpacity={0.55} />
                <stop offset="95%" stopColor="#c7bdf5" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <XAxis dataKey="label" hide={true} />
            <Tooltip
              contentStyle={{
                background: "rgba(255,255,255,0.97)",
                border: "none",
                borderRadius: 10,
                fontSize: 12,
                boxShadow: "0 4px 14px rgba(108,79,194,0.18)",
                padding: "8px 14px",
              }}
              labelStyle={{ color: "#555", fontWeight: 600, marginBottom: 4 }}
              itemStyle={{ color: "#7c6fd4" }}
              labelFormatter={(_, payload) => payload?.[0]?.payload?.fullLabel ?? ""}
              formatter={(val) => [val, "Appointments"]}
              cursor={{ stroke: "rgba(124, 111, 212, 0.4)", strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="v"
              stroke="#7c6fd4"
              strokeWidth={3}
              fill="url(#apptGrad)"
              activeDot={{
                r: 6,
                fill: "#7c6fd4",
                stroke: "#fff",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DoctorAppointmentsChart;
