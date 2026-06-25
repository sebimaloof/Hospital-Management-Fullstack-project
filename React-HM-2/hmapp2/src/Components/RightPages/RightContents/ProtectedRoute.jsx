
import { Navigate } from "react-router-dom";
import { getLoggedInUser } from "../../../auth";

export default function ProtectedRoute({ allowedRoles, children }) {
  const user = getLoggedInUser();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
