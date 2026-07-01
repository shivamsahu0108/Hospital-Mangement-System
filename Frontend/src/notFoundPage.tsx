import React, { useEffect } from "react";
import { useSelector } from "react-redux";

const NotFoundPage: React.FC = () => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      handleRedirect();
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  const user = useSelector((state: any) => state.user);
  const handleRedirect = () => {
    console.log("Redirecting based on role:", user?.role);

    if (user?.role?.toLowerCase() === "admin") {
      window.location.assign("/admin/dashboard");
      return;
    }

    else if (user?.role?.toLowerCase() === "doctor") {
      window.location.assign("/doctor/dashboard");
      return;
    }
    else if (user?.role?.toLowerCase() === "patient") {
      window.location.assign("/patient/dashboard");
      return;
    }
    // Default redirect if role is unknown or not set
    else 
      window.location.assign("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f8fbff 0%, #eef4ff 100%)",
        padding: "24px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "520px",
          width: "100%",
          background: "#ffffff",
          borderRadius: "24px",
          boxShadow: "0 20px 60px rgba(17, 24, 39, 0.12)",
          padding: "48px 32px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            margin: "0 auto 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)",
            color: "#1d4ed8",
            fontSize: "44px",
            fontWeight: 700,
          }}
        >
          404
        </div>

        <h1
          style={{
            margin: "0 0 12px",
            fontSize: "32px",
            lineHeight: 1.2,
            color: "#111827",
          }}
        >
          Page Not Found
        </h1>

        <p
          style={{
            margin: "0 0 32px",
            fontSize: "16px",
            lineHeight: 1.6,
            color: "#6b7280",
          }}
        >
          The page you are looking for does not exist or has been moved.
        </p>

        <p
          style={{
            margin: "0 0 32px",
            fontSize: "14px",
            lineHeight: 1.5,
            color: "#9ca3af",
          }}
        >
          Redirecting to the home page in 3 seconds.
        </p>

        <a
          onClick={(e) => {
            e.preventDefault();
            handleRedirect();
          }}
          style={{
            display: "inline-block",
            padding: "14px 24px",
            borderRadius: "12px",
            background: "#2563eb",
            color: "#ffffff",
            textDecoration: "none",
            fontWeight: 600,
            boxShadow: "0 10px 24px rgba(37, 99, 235, 0.25)",
          }}
        >
          Go to Dashboard
        </a>
      </div>
    </div>
  );
};

export default NotFoundPage;
