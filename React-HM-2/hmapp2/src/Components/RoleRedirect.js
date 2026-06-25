
import { Navigate } from "react-router-dom";
import { getLoggedInUser } from "../auth";

const RoleRedirect = () => {
  const user = getLoggedInUser();

  if (!user) return <Navigate to="/login" replace />;

  switch (user.role) {
    case "doctor":
      return <Navigate to="/hospital" replace />;
    case "pharmacy":
      return <Navigate to="/pharmacy" replace />;
    case "admin":
      return <Navigate to="/hospital" replace />; // admin can see hospital + pharmacy
    default:
      return <Navigate to="/login" replace />;
  }
};

export default RoleRedirect;
