import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { countAllReasons } from "../../../Service/AppointmentService";

interface ReasonEntry {
  name: string;
  value: number;
}

const FALLBACK_DATA: ReasonEntry[] = [
  { name: "Cardiac", value: 40 },
  { name: "Diabetes", value: 30 },
  { name: "Respiratory", value: 20 },
  { name: "Orthopedic", value: 5 },
  { name: "Other", value: 5 },
];

const COLORS = ["#3b5bdb", "#e8a838", "#868e96", "#2f9e44", "#c92a2a"];

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: any) => {
  // Keep label closer to pie (1.15) to prevent top cut-off
  const radius = innerRadius + (outerRadius - innerRadius) * 0.3;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if (percent < 0.06) return null;
  return (
    <text
      x={x}
      y={y}
      fill="black"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      fontSize={12}
      fontWeight={500}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const DiseaseDistribution = () => {
  const [data, setData] = useState<ReasonEntry[]>(FALLBACK_DATA);

  useEffect(() => {
    countAllReasons()
      .then((res: any) => {
        // API may return array of { reason/name, count/value } objects
        const list = Array.isArray(res)
          ? res
          : (res?.data ?? res?.reasons ?? []);
        if (list.length > 0) {
          const mapped: ReasonEntry[] = list.map((item: any) => ({
            name: item.reason ?? item.name ?? item.label ?? "Unknown",
            value: item.count ?? item.value ?? 0,
          }));
          setData(mapped);
        }
      })
      .catch(() => {
        // keep fallback data
      });
  }, []);

  return (
    <div
      style={{
        background: "#e8ede6",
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
        Disease Distribution
      </h3>

      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={100}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
            stroke="none"
          >
            {data.map((_entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          {/* Center label */}
          <text
            x="50%"
            y="48%"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={14}
            fill="#555"
            fontWeight={600}
          >
            Disease
          </text>
          <Tooltip
            contentStyle={{
              background: "rgba(255,255,255,0.95)",
              border: "none",
              borderRadius: 10,
              fontSize: 13,
            }}
            formatter={(value) => [`${value ?? ""}`, ""]}
          />
          <Legend
            iconType="circle"
            iconSize={10}
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DiseaseDistribution;
