import { jwtDecode } from "jwt-decode";
import type { JSX } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

interface PublicRoutesPropes {
  children: JSX.Element;
}
const PublicRoutes: React.FC<PublicRoutesPropes> = ({ children }) => {
  const token = useSelector((state: any) => state.jwt);
  if (token) {
    const user: any = jwtDecode(token);
    return <Navigate to={`/${user?.role?.toLowerCase()}/dashboard`} />;
  }
  return children;
};

export default PublicRoutes;
