import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function RequireUser({ children }) {
  const user = useSelector(state => state.auth.user);

  if (!user || user.role !== "user") {
    return <Navigate to="/login" />;
  }

  return children;
}
