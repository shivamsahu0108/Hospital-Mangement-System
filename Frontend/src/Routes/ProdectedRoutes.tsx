import type { JSX } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

interface ProdectedRoutesPropes {
  children: JSX.Element;
}
const ProdectedRoutes: React.FC<ProdectedRoutesPropes> = ({ children }) => {
  const token = useSelector((state: any) => state.jwt);
  if (token) {
    return children;
  }
  return <Navigate to="/login" />;
};

export default ProdectedRoutes;
