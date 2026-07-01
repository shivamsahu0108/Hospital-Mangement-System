import { useNavigate } from "react-router-dom";
import { Loader, Button, Badge } from "@mantine/core";
import {
  IconEdit,
  IconPhoneCall,
  IconMail,
  IconIdBadge2,
  IconMapPinFilled,
  IconVaccine,
  IconVirusOff,
  IconHeartbeat,
  IconCalendarEvent,
  IconUser,
} from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getPatient } from "../../../Service/PatientProfileService";
import { formatDate } from "../../../Utility/DateUtility";
import { useProfilePicture } from "../../../Hooks/useProfilePicture";
import { BloodGroupReverseMap } from "../../../Utility/extraUtility";

const Profile = () => {
  const navigate = useNavigate();
  const user = useSelector((state: any) => state.user);
  const [profile, setProfile] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  const {
    profileImage: profilePicture,
    isImageLoading,
    fetchProfilePicture: getProfilePicture,
  } = useProfilePicture();

  useEffect(() => {
    setIsLoading(true);
    getPatient(user.profileId)
      .then((res: any) => {
        const formatted = {
          ...res,
          bloodGroup: BloodGroupReverseMap[res.bloodGroup] || "",
          allergies: Array.isArray(res.allergies)
            ? res.allergies
            : res.allergies
              ? [res.allergies]
              : [],
        };
        setProfile(formatted);
        const id = formatted.profilePictureId;
        if (id) {
          getProfilePicture(id);
        }
      })
      .catch((error: any) => {
        console.log(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [user.profileId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <Loader size="xl" />
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 max-w-6xl mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* ── Left Column: Profile Card ── */}
        <div className="lg:w-72 shrink-0">
          <div className="bg-dark rounded-2xl overflow-hidden shadow-lg flex flex-col items-center p-8 gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-primary-400/20 p-1 ring-4 ring-primary-400/40 shadow-xl">
                {isImageLoading ? (
                  <div className="w-full h-full rounded-full flex items-center justify-center bg-gray-800">
                    <Loader size="sm" color="white" />
                  </div>
                ) : (
                  <img
                    src={profilePicture || "/avatar.png"}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover"
                  />
                )}
              </div>
              <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-dark shadow"></span>
            </div>

            {/* Name & Role */}
            <div className="text-center">
              <h1 className="text-xl font-bold text-white tracking-tight">
                {profile.name || user.name || "Unknown Patient"}
              </h1>
              <p className="text-primary-300 text-sm font-medium mt-0.5">
                {user.email}
              </p>
            </div>

            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <Badge
                color="primary"
                variant="light"
                radius="xl"
                size="md"
                leftSection={<IconUser size={12} />}
              >
                {user.role}
              </Badge>
              <Badge color="green" variant="light" radius="xl" size="md">
                ● Active
              </Badge>
            </div>

            {/* Quick stats */}
            <div className="w-full border-t border-white/10 pt-5 grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <p className="text-primary-300 text-xs font-semibold uppercase tracking-wider mb-1">
                  Blood
                </p>
                <p className="text-white text-lg font-bold">
                  {profile.bloodGroup || "—"}
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <p className="text-primary-300 text-xs font-semibold uppercase tracking-wider mb-1">
                  DOB
                </p>
                <p className="text-white text-xs font-semibold leading-tight">
                  {profile.dob ? formatDate(profile.dob) : "—"}
                </p>
              </div>
            </div>

            {/* Edit Button */}
            <Button
              variant="gradient"
              gradient={{ from: "primary.4", to: "primary.7", deg: 135 }}
              size="md"
              radius="xl"
              leftSection={<IconEdit size={16} />}
              onClick={() => navigate("/patient/profile/edit")}
              className="w-full mt-2"
            >
              Edit Profile
            </Button>
          </div>
        </div>

        {/* ── Right Column: Details ── */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Personal Details Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="p-2 bg-primary-50 rounded-lg">
                <IconIdBadge2 size={20} className="text-primary-500" />
              </div>
              <h2 className="text-base font-bold text-gray-800">
                Personal Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
              <InfoRow
                icon={<IconCalendarEvent size={16} />}
                label="Date of Birth"
                value={profile.dob ? formatDate(profile.dob) : "Not Provided"}
              />
              <InfoRow
                icon={<IconMail size={16} />}
                label="Email Address"
                value={user.email}
              />
              <InfoRow
                icon={<IconPhoneCall size={16} />}
                label="Phone Number"
                value={profile.phone || "Not Provided"}
              />
              <InfoRow
                icon={<IconIdBadge2 size={16} />}
                label="Aadhar Number"
                value={profile.aadharNo || "Not Provided"}
              />
              <InfoRow
                icon={<IconMapPinFilled size={16} />}
                label="Address"
                value={profile.address || "Not Provided"}
                colSpan
              />
            </div>
          </div>

          {/* Medical Profile Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="p-2 bg-rose-50 rounded-lg">
                <IconHeartbeat size={20} className="text-rose-500" />
              </div>
              <h2 className="text-base font-bold text-gray-800">
                Medical Profile
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
              <div className="flex items-start gap-3 py-3 border-b border-gray-50">
                <div className="mt-0.5 text-gray-400">
                  <IconVaccine size={16} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">
                    Blood Group
                  </p>
                  {profile.bloodGroup ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded font-bold bg-rose-50 text-rose-600 border border-rose-100 text-sm">
                      {profile.bloodGroup}
                    </span>
                  ) : (
                    <span className="text-gray-700 font-medium text-sm">
                      Not Provided
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 py-3 border-b border-gray-50">
                <div className="mt-0.5 text-gray-400">
                  <IconVirusOff size={16} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">
                    Allergies
                  </p>
                  {profile.allergies && profile.allergies.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {profile.allergies.map(
                        (allergy: string, index: number) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 rounded border border-amber-200"
                          >
                            {allergy}
                          </span>
                        ),
                      )}
                    </div>
                  ) : (
                    <span className="text-gray-700 font-medium text-sm">
                      None
                    </span>
                  )}
                </div>
              </div>

              <InfoRow
                icon={<IconHeartbeat size={16} />}
                label="Chronic Diseases"
                value={profile.chronicDiseases || "None"}
                colSpan
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper for clean info rows
const InfoRow = ({
  icon,
  label,
  value,
  colSpan,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  colSpan?: boolean;
}) => (
  <div
    className={`flex items-start gap-3 py-3 border-b border-gray-50 last:border-0 ${colSpan ? "sm:col-span-2" : ""}`}
  >
    <div className="mt-0.5 text-gray-400 shrink-0">{icon}</div>
    <div>
      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">
        {label}
      </p>
      <p className="text-gray-700 font-medium text-sm">{value}</p>
    </div>
  </div>
);

export default Profile;
