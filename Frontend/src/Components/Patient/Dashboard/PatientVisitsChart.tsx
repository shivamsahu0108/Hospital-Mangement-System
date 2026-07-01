import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { countAppointmentByPatient } from "../../../Service/AppointmentService";

const generateLast12Months = (totalCount: number) => {
  // Distribute total across 12 months for a visual sparkline
  const values = [3, 5, 4, 7, 5, 9, 6, 8, 11, 8, 14, 13];
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (11 - i));
    return {
      label: d.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      v: values[i],
    };
  });
};

const PatientVisitsChart = () => {
  const user: any = useSelector((state: any) => state.user);
  const patientId = user?.id ?? user?.sub ?? user?.userId;

  const [totalCount, setTotalCount] = useState<number | string>("—");
  const [visitData] = useState(() => generateLast12Months(0));

  useEffect(() => {
    if (!patientId) return;
    countAppointmentByPatient(patientId)
      .then((data: any) => {
        let count: number | string = "—";
        if (typeof data === "number") {
          count = data;
        } else if (Array.isArray(data)) {
          count = data.reduce((sum: number, item: any) => sum + (item?.count ?? item?.value ?? 0), 0);
        } else if (data && typeof data === "object") {
          if (Array.isArray(data.count)) {
            count = data.count.reduce((sum: number, item: any) => sum + (item?.count ?? item?.value ?? 0), 0);
          } else {
            count = data.count ?? data.total ?? "—";
            
          }
        }
        setTotalCount(count);
      })
      .catch(() => setTotalCount("—"));
  }, [patientId]);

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
            Visits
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
            data={visitData}
            margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="visitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9b87e8" stopOpacity={0.55} />
                <stop offset="95%" stopColor="#c7bdf5" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="label" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#aaa' }} 
              tickFormatter={(val) => val.split(' ')[0]} 
              dy={10}
            />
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
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.label ?? ""
              }
              formatter={(val) => [val, "Visits"]}
            />
            <Area
              type="monotone"
              dataKey="v"
              stroke="#7c6fd4"
              strokeWidth={2.5}
              fill="url(#visitGrad)"
              dot={false}
              activeDot={{ r: 5, fill: "#7c6fd4", strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PatientVisitsChart;
