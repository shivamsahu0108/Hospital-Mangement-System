import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { IconCalendarCheck, IconUsers } from "@tabler/icons-react";
import { countAppointmentByDoctor } from "../../../Service/AppointmentService";
import { getDoctor } from "../../../Service/DoctorProfileService";
import { useProfilePicture } from "../../../Hooks/useProfilePicture";

interface users {
  id: number;
  name: string;
  specialization: string;
  department: string;
}
const DoctorWelcomeCard = ({profileId}: any) => {
  const [user, setUser] = useState<users | null>(null);

  const {
    profileImage,
    setProfileImage,
    isImageLoading,
    fetchProfilePicture,
  } = useProfilePicture(null);

  const doctorId = user?.id;
  const doctorName = user?.name;
  const specialization = user?.specialization;
  const department = user?.department;

  const [appointmentCount, setAppointmentCount] = useState<number | string>(
    "—",
  );

  useEffect(() => {
    if (!profileId) return;
    countAppointmentByDoctor(profileId)
      .then((data: any) => {
        let count: number | string = "—";
        if (typeof data === "number") {
          count = data;
        } else if (Array.isArray(data)) {
          count = data.reduce(
            (sum: number, item: any) => sum + (item?.count ?? item?.value ?? 0),
            0,
          );
        } else if (data && typeof data === "object") {
          if (Array.isArray(data.count)) {
            count = data.count.reduce(
              (sum: number, item: any) =>
                sum + (item?.count ?? item?.value ?? 0),
              0,
            );
          } else {
            count = data.count ?? data.total ?? "—";
          }
        }
        setAppointmentCount(count);
      })
      .catch(() => setAppointmentCount("—"));
    getDoctor(profileId).then((data: any) => {
      console.log(data);

      setUser(data);
      if (data.profilePictureId) {
        fetchProfilePicture(data.profilePictureId);
      } else if (data.profilePicture) {
        setProfileImage(data.profilePicture);
      }
    });
  }, [doctorId]);

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #e8eaf6 0%, #ede7f6 100%)",
        borderRadius: 24,
        padding: "28px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 4px 24px rgba(108, 79, 194, 0.08)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blobs */}
      <div
        style={{
          position: "absolute",
          top: -40,
          right: 160,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background: "rgba(149, 117, 205, 0.12)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -50,
          left: 220,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "rgba(149, 117, 205, 0.1)",
          pointerEvents: "none",
        }}
      />

      {/* Left: Text + badges */}
      <div style={{ zIndex: 1 }}>
        <p
          style={{
            margin: 0,
            fontSize: 13,
            fontWeight: 500,
            color: "#7c6fd4",
            marginBottom: 4,
            letterSpacing: 0.3,
          }}
        >
          Welcome Back
        </p>
        <h2
          style={{
            margin: 0,
            fontSize: 26,
            fontWeight: 800,
            color: "#5c35c9",
            letterSpacing: "-0.5px",
            marginBottom: 4,
          }}
        >
          {doctorName}
        </h2>
        <p
          style={{
            margin: 0,
            fontSize: 13,
            color: "#888",
            marginBottom: 22,
          }}
        >
          {specialization}, {department}
        </p>

        {/* Stat badges */}
        <div style={{ display: "flex", gap: 14 }}>
          {/* Appointments badge */}
          <div
            style={{
              background: "#dcd4f7",
              borderRadius: 14,
              padding: "10px 20px",
              textAlign: "center",
              minWidth: 100,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 4,
                justifyContent: "center",
              }}
            >
              <IconCalendarCheck size={14} color="#7c6fd4" />
              <span style={{ fontSize: 12, color: "#7c6fd4", fontWeight: 600 }}>
                Appointments
              </span>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 22,
                fontWeight: 800,
                color: "#5c35c9",
              }}
            >
              {appointmentCount}
            </p>
          </div>

          {/* Patients badge */}
          <div
            style={{
              background: "#fde8c8",
              borderRadius: 14,
              padding: "10px 20px",
              textAlign: "center",
              minWidth: 100,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 4,
                justifyContent: "center",
              }}
            >
              <IconUsers size={14} color="#d4831a" />
              <span style={{ fontSize: 12, color: "#d4831a", fontWeight: 600 }}>
                Patients
              </span>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 22,
                fontWeight: 800,
                color: "#c06a10",
              }}
            >
              {appointmentCount}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Doctor avatar */}
      <div
        style={{
          zIndex: 1,
          width: 110,
          height: 110,
          borderRadius: "50%",
          overflow: "hidden",
          border: "4px solid rgba(108, 79, 194, 0.2)",
          flexShrink: 0,
          background: "#c5b7ea",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 40,
        }}
      >
        {isImageLoading ? (
          <div
            style={{
              width: 30,
              height: 30,
              border: "3px solid rgba(124, 111, 212, 0.3)",
              borderTop: "3px solid #7c6fd4",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          >
            <style>
              {`
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `}
            </style>
          </div>
        ) : profileImage ? (
          <img
            src={profileImage}
            alt="Profile"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          "👨‍⚕️"
        )}
      </div>
    </div>
  );
};

export default DoctorWelcomeCard;
