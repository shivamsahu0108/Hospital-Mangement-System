import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { countReasonByDoctor } from "../../../Service/AppointmentService";

interface ReasonEntry {
  name: string;
  value: number;
}

const FALLBACK_DATA: ReasonEntry[] = [
  { name: "Cardiac", value: 40 },
  { name: "Diabetes", value: 30 },
  { name: "Respiratory", value: 20 },
  { name: "Orthopedic", value: 10 },
];

const COLORS = ["#3b5bdb", "#e8a838", "#868e96", "#2f9e44"];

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
  const radius = innerRadius + (outerRadius - innerRadius) * 0.25;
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
      fontSize={11}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const DoctorDiseaseDistribution = ({ profileId }: any) => {
  const [data, setData] = useState<ReasonEntry[]>(FALLBACK_DATA);

  useEffect(() => {
    if (!profileId) return;
    countReasonByDoctor(profileId)
      .then((res: any) => {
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
  }, [profileId]);

  // Custom legend using current data
  const CustomLegend = () => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "8px 18px",
        marginTop: 12,
        justifyContent: "center",
      }}
    >
      {data.map((entry, index) => (
        <div
          key={entry.name}
          style={{ display: "flex", alignItems: "center", gap: 6 }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: COLORS[index % COLORS.length],
              flexShrink: 0,
            }}
          />
          <span style={{ fontSize: 12, color: "#555", fontWeight: 500 }}>
            {entry.name}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      style={{
        background: "#eef5ec",
        borderRadius: 24,
        padding: "24px 20px 20px",
        boxShadow: "0 4px 24px rgba(47, 158, 68, 0.06)",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <h3
        style={{
          margin: 0,
          marginBottom: 8,
          fontSize: 17,
          fontWeight: 700,
          color: "#222",
        }}
      >
        Disease Distribution
      </h3>

      <ResponsiveContainer width="100%" height={230}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={62}
            outerRadius={95}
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
            y="47%"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={13}
            fill="#666"
            fontWeight={600}
          >
            Disease
          </text>
          <Tooltip
            contentStyle={{
              background: "rgba(255,255,255,0.97)",
              border: "none",
              borderRadius: 10,
              fontSize: 13,
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
            formatter={(value) => [`${value ?? ""}`, ""]}
          />
        </PieChart>
      </ResponsiveContainer>

      <CustomLegend />
    </div>
  );
};

export default DoctorDiseaseDistribution;
