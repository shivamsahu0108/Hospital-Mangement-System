import { useEffect, useState } from "react";
import { getAllDoctors } from "../../../Service/DoctorProfileService";
import DoctorCard from "./DoctorCard";
import type { DoctorData } from "./DoctorCard";

const Doctor = () => {
  const [doctors, setDoctors] = useState<DoctorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const data = await getAllDoctors();
        setDoctors(data);
        setError(null);
      } catch (err: any) {
        setError(err?.response?.data?.message || "Failed to fetch doctors.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) {
    return <div className="p-10 text-center text-[#666] text-lg">Loading doctors...</div>;
  }

  if (error) {
    return <div className="p-10 text-center text-[#666] text-lg">{error}</div>;
  }

  return (
    <div className="px-5 py-[15px] min-h-screen font-sans">
      <h1 className="text-[#3fa98e] text-2xl font-semibold mt-0 mb-[30px]">Doctors</h1>

      <div className="flex flex-wrap gap-6">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default Doctor;
