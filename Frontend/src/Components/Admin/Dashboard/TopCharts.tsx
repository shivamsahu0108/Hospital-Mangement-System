import { useEffect, useState } from "react";
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from "recharts";
import {
  IconCalendarCheck,
  IconUsers,
  IconStethoscope,
} from "@tabler/icons-react";
import { countAllAppointment } from "../../../Service/AppointmentService";
import { getRegistrationCounts } from "../../../Service/UserService";

// ─── Helper: convert [{month, count}] → [{v: count, label: month}] ─────────
const toSparkline = (arr: { month: string; count: number }[]) =>
  arr.map((item) => ({ v: item.count, label: item.month }));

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

// ─── Types ────────────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  data: { v: number; label?: string }[];
  color: string; // card background
  strokeColor: string; // icon colour (dark shade of card)
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

const StatCard = ({
  label,
  value,
  icon,
  data,
  color,
  strokeColor,
}: StatCardProps) => {
  const gradientId = `grad-${label.replace(/\s/g, "")}`;
  const chartData = fillAllMonths(data);

  return (
    <div
      style={{
        background: color,
        borderRadius: 5,
        minHeight: 150,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      {/* Top section */}
      <div className="flex items-start justify-between px-5 pt-5 pb-1">
        {/* Icon bubble */}
        <div
          style={{ background: "rgba(255,255,255,0.35)", borderRadius: 14 }}
          className="p-3 flex items-center justify-center"
        >
          <span style={{ color: strokeColor }}>{icon}</span>
        </div>

        {/* Label + Value */}
        <div className="text-right">
          <p
            style={{
              color: "rgba(255,255,255,0.85)",
              fontSize: 13,
              fontWeight: 500,
              marginBottom: 2,
            }}
          >
            {label}
          </p>
          <p
            style={{
              color: "#fff",
              fontSize: 36,
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {value}
          </p>
        </div>
      </div>

      {/* Area chart */}
      <div style={{ height: 110, minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 0, left: 0, bottom: 5 }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={strokeColor} stopOpacity={0.5} />
                <stop offset="100%" stopColor={strokeColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="label" hide={true} />
            <Tooltip
              contentStyle={{
                background: "rgba(255,255,255,0.95)",
                border: "none",
                borderRadius: 10,
                fontSize: 12,
                color: "#333",
                boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
              }}
              itemStyle={{ color: "#333" }}
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.fullLabel ?? ""
              }
              formatter={(val) => [val ?? "", label]}
              cursor={{ stroke: "rgba(255,255,255,0.4)", strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="v"
              stroke={strokeColor}
              strokeWidth={3}
              fill={`url(#${gradientId})`}
              // dot={{ r: 3, fill: strokeColor, strokeWidth: 0 }}
              activeDot={{
                r: 6,
                fill: strokeColor,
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

// ─── Helper: safely sum a monthly count array ─────────────────────────────────
const sumCounts = (arr: any[]): number =>
  arr.reduce((sum, item) => sum + (item.count ?? item.value ?? 0), 0);

// ─── TopCharts ────────────────────────────────────────────────────────────────

const TopCharts = () => {
  const [totalAppointments, setTotalAppointments] = useState<number | string>(
    "—",
  );
  const [totalPatients, setTotalPatients] = useState<number | string>("—");
  const [totalDoctors, setTotalDoctors] = useState<number | string>("—");
  const [appointmentSparkline, setAppointmentSparkline] = useState<
    { v: number; label?: string }[]
  >([]);
  const [patientSparkline, setPatientSparkline] = useState<
    { v: number; label?: string }[]
  >([]);
  const [doctorSparkline, setDoctorSparkline] = useState<
    { v: number; label?: string }[]
  >([]);

  useEffect(() => {
    // ── Appointment total ─────────────────────────────────────────────────────
    countAllAppointment()
      .then((data: any) => {
        if (typeof data === "number") {
          setTotalAppointments(data);
        } else if (Array.isArray(data)) {
          // e.g. [{month: "June", count: 4}, ...]
          setTotalAppointments(sumCounts(data));
          if (data.length > 0) setAppointmentSparkline(toSparkline(data));
        } else if (data !== null && typeof data === "object") {
          setTotalAppointments(data.count ?? data.total ?? "—");
        } else {
          setTotalAppointments("—");
        }
      })
      .catch(() => setTotalAppointments("—"));

    // ── Patient & Doctor registration counts ──────────────────────────────────
    // Response: { doctorCounts: [{month, count}], patientCounts: [{month, count}] }
    getRegistrationCounts()
      .then((res: any) => {
        const patientArr: { month: string; count: number }[] =
          res?.patientCounts ?? [];
        const doctorArr: { month: string; count: number }[] =
          res?.doctorCounts ?? [];

        // Total counts (sum all months)
        setTotalPatients(sumCounts(patientArr));
        setTotalDoctors(sumCounts(doctorArr));

        // Sparkline data (real monthly trend)
        if (patientArr.length > 0) setPatientSparkline(toSparkline(patientArr));
        if (doctorArr.length > 0) setDoctorSparkline(toSparkline(doctorArr));
      })
      .catch(() => {
        setTotalPatients("—");
        setTotalDoctors("—");
      });
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 20,
      }}
    >
      <StatCard
        label="Appointments"
        value={totalAppointments}
        icon={<IconCalendarCheck size={24} stroke={2} />}
        data={
          appointmentSparkline.length > 0 ? appointmentSparkline : [{ v: 1 }]
        }
        color="#b5a3e0"
        strokeColor="#6c4fc2"
      />

      <StatCard
        label="Patients"
        value={totalPatients}
        icon={<IconUsers size={24} stroke={2} />}
        data={patientSparkline.length > 0 ? patientSparkline : [{ v: 1 }]}
        color="#d9b896"
        strokeColor="#a0622c"
      />

      <StatCard
        label="Doctors"
        value={totalDoctors}
        icon={<IconStethoscope size={24} stroke={2} />}
        data={doctorSparkline.length > 0 ? doctorSparkline : [{ v: 1 }]}
        color="#9ecfb0"
        strokeColor="#2e7d52"
      />
    </div>
  );
};

export default TopCharts;
