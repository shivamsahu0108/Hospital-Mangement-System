import React from "react";
import { IconMail, IconPhone, IconMapPin, IconBriefcase } from "@tabler/icons-react";

export interface DoctorData {
  id: number;
  name: string;
  email: string;
  dob: string;
  phone: string;
  address: string;
  licenseNo: string;
  specialization: string;
  department: string;
  totalExp: number;
}

interface DoctorCardProps {
  doctor: DoctorData;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const getInitials = (name: string) => {
    if (!name) return "NA";
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="rounded-2xl w-[350px] p-6 border-[1.5px] border-[#91c5ad] bg-transparent shadow-[0_4px_6px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_12px_rgba(0,0,0,0.08)] cursor-pointer">
      <div className="flex items-center mb-6 gap-4">
        <div className="w-14 h-14 rounded-full bg-[#41b292] text-white flex justify-center items-center text-[22px] font-bold tracking-wide">
          {getInitials(doctor.name)}
        </div>
        <div className="flex flex-col">
          <h2 className="m-0 text-[17px] font-medium text-[#1a202c]">
            {doctor.name}
          </h2>
          <div className="flex flex-row mt-0.5">
            <h3 className="m-0 text-[14px] font-medium text-[#718096]">
              {doctor.department} • {doctor.specialization}
            </h3>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-[18px]">
        <div className="flex items-center gap-4 text-[15px]">
          <div className="flex justify-center items-center w-8 h-8 rounded-full bg-[#d0e5da] text-[#41b292]">
            <IconMail size={18} stroke={1.5} />
          </div>
          <span className="text-[#333333] break-all">
            {doctor.email}
          </span>
        </div>
        
        <div className="flex items-center gap-4 text-[15px]">
          <div className="flex justify-center items-center w-8 h-8 rounded-full bg-[#d0e5da] text-[#41b292]">
            <IconPhone size={18} stroke={1.5} />
          </div>
          <span className="text-[#333333] break-all">
            +91 {doctor.phone}
          </span>
        </div>
        
        <div className="flex items-center gap-4 text-[15px]">
          <div className="flex justify-center items-center w-8 h-8 rounded-full bg-[#d0e5da] text-[#41b292]">
            <IconMapPin size={18} stroke={1.5} />
          </div>
          <span className="text-[#333333] break-all">
            {doctor.address}
          </span>
        </div>
       
        <div className="flex items-center gap-4 text-[15px]">
          <div className="flex justify-center items-center w-8 h-8 rounded-full bg-[#d0e5da] text-[#41b292]">
            <IconBriefcase size={18} stroke={1.5} />
          </div>
          <span className="text-[#333333] break-all">
            {doctor.totalExp} Years
          </span>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
