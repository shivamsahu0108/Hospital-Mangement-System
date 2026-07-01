import { useEffect, useState } from "react";
import { getAllMedicine } from "../../../Service/MedicineService";

interface Medicine {
  id: number;
  name: string;
  dosage?: string;
  type?: string;
  manufacturer?: string;
  company?: string;
  stock?: number;
  quantity?: number;
}

const stockColor = (stock: number) => {
  if (stock >= 60) return "#2f9e44";
  if (stock >= 30) return "#e8a838";
  return "#c92a2a";
};

const MedicinesCard = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);

  useEffect(() => {
    getAllMedicine()
      .then((res: any) => {
        const data = Array.isArray(res) ? res : (res?.data ?? []);
        setMedicines(data.slice(0, 4)); // display top 4
      })
      .catch(() => {
        console.error("Failed to fetch medicines");
      });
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
        Medicines
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {medicines.map((med) => (
          <div
            key={med.id}
            style={{
              background: "#f5ede3",
              borderRadius: 14,
              padding: "13px 16px",
              borderLeft: "4px solid #d4733a",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              transition: "box-shadow 0.2s",
            }}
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
                {med.name}
              </p>
              <p
                style={{ margin: 0, fontSize: 12, color: "#888", marginTop: 2 }}
              >
                {med.manufacturer ?? med.company ?? "Unknown Manufacturer"}
              </p>
            </div>

            {/* Right */}
            <div style={{ textAlign: "right" }}>
              {(med.dosage || med.type) && (
                <p
                  style={{
                    margin: 0,
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#555",
                  }}
                >
                  {med.dosage}mg
                </p>
              )}
              <p
                style={{
                  margin: 0,
                  fontSize: 12,
                  color: stockColor(med.stock ?? med.quantity ?? 0),
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                Stock: {med.stock ?? med.quantity ?? 0}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicinesCard;
