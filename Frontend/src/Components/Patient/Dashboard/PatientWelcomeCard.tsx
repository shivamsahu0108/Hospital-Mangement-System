import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { IconHeartbeat, IconPill } from "@tabler/icons-react";
import {
  countAppointmentByPatient,
  getMedicinesConsumedByPatientId,
} from "../../../Service/AppointmentService";
import { BloodGroupReverseMap } from "../../../Utility/extraUtility";
import { getPatient } from "../../../Service/PatientProfileService";
import type { Patient } from "../../../Interface/Patient";
import { getMedia } from "../../../Service/MediaService";
import { useProfilePicture } from "../../../Hooks/useProfilePicture";

const PatientWelcomeCard = () => {
  const users: any = useSelector((state: any) => state.user);
  const [user, setUser] = useState<Patient | null>(null);
  const [visitCount, setVisitCount] = useState<number | string>("—");
  const [medicationCount, setMedicationCount] = useState<number | string>("—");
  const profileId = users.profileId;
  const { profileImage, setProfileImage, isImageLoading, fetchProfilePicture } =
    useProfilePicture(null);
  useEffect(() => {
    if (!profileId) return;
    getPatient(profileId)
      .then((data: any) => {
        setUser(data);
        if (data.profilePictureId) {
          fetchProfilePicture(data.profilePictureId);
        } else if (data.profilePicture) {
          setProfileImage(data.profilePicture);
        }
      })
      .catch(() => {});

    countAppointmentByPatient(profileId)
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
            count = data.count ?? data.total ?? 0;
          }
        }
        setVisitCount(count);
      })
      .catch(() => setVisitCount("—"));

    getMedicinesConsumedByPatientId(profileId)
      .then((data: any) => {
        const list = Array.isArray(data)
          ? data
          : (data?.medicines ?? data?.data ?? []);
        setMedicationCount(list.length);
      })
      .catch(() => setMedicationCount("—"));
  }, [profileId]);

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

      {/* Left: Text + badges */}
      <div style={{ zIndex: 1 }}>
        <p
          style={{
            margin: 0,
            fontSize: 13,
            fontWeight: 500,
            color: "#7c6fd4",
            marginBottom: 4,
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
          {user?.name}
        </h2>
        <p
          style={{
            margin: 0,
            fontSize: 13,
            color: "#888",
            marginBottom: 22,
          }}
        >
          {BloodGroupReverseMap[user?.bloodGroup || ""]}, {user?.address}
        </p>

        {/* Stat badges */}
        <div style={{ display: "flex", gap: 14 }}>
          {/* Visits badge */}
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
              <IconHeartbeat size={14} color="#7c6fd4" />
              <span style={{ fontSize: 12, color: "#7c6fd4", fontWeight: 600 }}>
                Visits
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
              {visitCount}
            </p>
          </div>

          {/* Medications badge */}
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
              <IconPill size={14} color="#d4831a" />
              <span style={{ fontSize: 12, color: "#d4831a", fontWeight: 600 }}>
                Medications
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
              {medicationCount}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Patient avatar */}
      <div
        style={{
          zIndex: 1,
          width: 100,
          height: 100,
          borderRadius: "50%",
          overflow: "hidden",
          border: "4px solid rgba(108, 79, 194, 0.2)",
          flexShrink: 0,
          background: "#c5b7ea",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 38,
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
          "👤"
        )}
      </div>
    </div>
  );
};

export default PatientWelcomeCard;
