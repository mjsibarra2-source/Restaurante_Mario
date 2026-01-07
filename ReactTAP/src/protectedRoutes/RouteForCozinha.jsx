import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";

export default function RouteForCozinha({ element }) {
  const { user } = useContext(AuthContext);

  if ((user && user.role != "cozinha") || !user) {
    return <Navigate to="/cozinha" replace />;
  }

  return element;
}