import { useNavigate } from "react-router-dom";
import { 
  IconEdit, 
  IconPhoneCall, 
  IconMail, 
  IconIdBadge2, 
  IconMapPinFilled, 
  IconVaccine, 
  IconVirusOff, 
  IconHeartbeat,
  IconCalendarEvent
} from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getPatient } from "../../../Service/PatientProfileService";
import { formatDate } from "../../../Utility/DateUtility";

const patientImg = "/avatar.png";

const bloodGroupReverseMap: any = {
  A_POSITIVE: "A+",
  A_NEGATIVE: "A-",
  B_POSITIVE: "B+",
  B_NEGATIVE: "B-",
  AB_POSITIVE: "AB+",
  AB_NEGATIVE: "AB-",
  O_POSITIVE: "O+",
  O_NEGATIVE: "O-",
};

const Profile = () => {
  const navigate = useNavigate();
  const user = useSelector((state: any) => state.user);
  const [profile, setProfile] = useState<any>({});

  useEffect(() => {
    getPatient(user.profileId)
      .then((res: any) => {
        const formatted = {
          ...res,
          bloodGroup: bloodGroupReverseMap[res.bloodGroup] || "",
          allergies: Array.isArray(res.allergies)
            ? res.allergies
            : res.allergies
              ? [res.allergies]
              : [],
        };
        setProfile(formatted);
      })
      .catch((error: any) => {
        console.log(error);
      });
  }, [user.profileId]);

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto w-full">
      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden border border-gray-100">
        
        {/* Banner */}
        <div className="h-32 sm:h-48 bg-linear-to-r from-primary-400 to-indigo-500 relative">
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* Profile Card Header */}
        <div className="px-6 sm:px-10 pb-8 relative flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-5 -mt-16 sm:-mt-20 relative z-10 w-full">
            <div className="p-1.5 bg-white rounded-full shadow-md w-fit">
              <img 
                src={patientImg} 
                alt="Profile" 
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-gray-50"
              />
            </div>
            
            <div className="flex flex-col pb-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                {profile.name || user.name || "Unknown Patient"}
              </h1>
              <div className="flex items-center gap-3 mt-1.5">
                <span className="px-3 py-1 flex items-center justify-center text-xs font-semibold bg-primary-50 text-primary-600 rounded-full border border-primary-100 uppercase tracking-wider">
                  {user.role}
                </span>
                <span className="px-3 py-1 flex items-center justify-center text-xs font-semibold bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                  Active
                </span>
              </div>
            </div>
          </div>
          
          <div className="sm:pb-2 pt-2 sm:pt-0 shrink-0">
            <button 
              onClick={() => navigate("/patient/profile/edit")}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm w-full sm:w-auto justify-center focus:outline-none focus:ring-2 focus:ring-primary-100 focus:ring-offset-2"
            >
              <IconEdit size={18} className="text-gray-500" />
              Edit Profile
            </button>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Info Grid */}
        <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16">
          
          {/* Personal Info */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <IconIdBadge2 size={22} className="text-primary-400" />
              Personal Details
            </h2>
            
            <div className="space-y-5">
              <InfoItem 
                icon={<IconCalendarEvent size={18} className="text-gray-400" />}
                label="Date of Birth" 
                value={profile.dob ? formatDate(profile.dob) : "Not Provided"} 
              />
              <InfoItem 
                icon={<IconMail size={18} className="text-gray-400" />}
                label="Email Address" 
                value={user.email} 
              />
              <InfoItem 
                icon={<IconPhoneCall size={18} className="text-gray-400" />}
                label="Phone Number" 
                value={profile.phone || "Not Provided"} 
              />
              <InfoItem 
                icon={<IconIdBadge2 size={18} className="text-gray-400" />}
                label="Aadhar Number" 
                value={profile.aadharNo || "Not Provided"} 
              />
              <InfoItem 
                icon={<IconMapPinFilled size={18} className="text-gray-400" />}
                label="Address" 
                value={profile.address || "Not Provided"} 
              />
            </div>
          </div>

          {/* Medical Info */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <IconHeartbeat size={22} className="text-rose-400" />
              Medical Profile
            </h2>
            
            <div className="space-y-5">
              <InfoItem 
                icon={<IconVaccine size={18} className="text-gray-400" />}
                label="Blood Group" 
                value={
                  <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded font-bold bg-rose-50 text-rose-600 border border-rose-100">
                    {profile.bloodGroup || "Not Provided"}
                  </span>
                } 
              />
              <InfoItem 
                icon={<IconVirusOff size={18} className="text-gray-400" />}
                label="Allergies" 
                value={
                  profile.allergies && profile.allergies.length > 0 ? (
                    <div className="flex flex-wrap gap-2 mt-1">
                      {profile.allergies.map((allergy: string, index: number) => (
                        <span key={index} className="px-2.5 py-1 text-xs font-semibold bg-amber-50 text-amber-700 rounded-md border border-amber-200">
                          {allergy}
                        </span>
                      ))}
                    </div>
                  ) : (
                    "None"
                  )
                } 
              />
              <InfoItem 
                icon={<IconHeartbeat size={18} className="text-gray-400" />}
                label="Chronic Diseases" 
                value={profile.chronicDiseases || "None"} 
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// Helper component for clean repeated info rows
const InfoItem = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: React.ReactNode }) => (
  <div className="flex items-start gap-3 w-full">
    <div className="mt-0.5">{icon}</div>
    <div className="flex flex-col w-full border-b border-gray-100 pb-3 last:border-0 last:pb-0">
      <span className="text-sm font-semibold text-gray-400 mb-0.5">{label}</span>
      <div className="text-base text-gray-800 font-medium">
        {value}
      </div>
    </div>
  </div>
);

export default Profile;
