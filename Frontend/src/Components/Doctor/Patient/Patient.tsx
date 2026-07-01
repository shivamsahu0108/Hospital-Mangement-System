import { useEffect, useState } from "react";
import { getAllPatients } from "../../../Service/PatientProfileService";
import PatientCard from "./PatientCard";
import type { PatientData } from "./PatientCard";
import { getPatientsByDoctorId } from "../../../Service/AppointmentService";
import { useSelector } from "react-redux";

const Patient = () => {
  const user = useSelector((state: any) => state.user);
  const [patients, setPatients] = useState<PatientData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setLoading(true);
        const data = await getPatientsByDoctorId(user.profileId);
        setPatients(data);
        setError(null);
      } catch (err: any) {
        setError(err?.response?.data?.message || "Failed to fetch patients.");
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  if (loading) {
    return <div className="p-10 text-center text-[#666] text-lg">Loading patients...</div>;
  }

  if (error) {
    return <div className="p-10 text-center text-[#666] text-lg">{error}</div>;
  }

  return (
    <div className="px-5 py-[15px]  min-h-screen font-sans">
      <h1 className="text-[#3fa98e] text-2xl font-semibold mt-0 mb-[30px]">Patients</h1>

      <div className="flex flex-wrap gap-6">
        {patients.map((patient) => (
          <PatientCard key={patient.id} patient={patient} />
        ))}
      </div>
    </div>
  );
};

export default Patient;