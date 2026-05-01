import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
import { useAuthReducer } from "../context/AuthContextReducer";

function ProtectedRoute({ children }) {
  const { token } = useAuthReducer();
  // const { token } = useAuth();

  //prevents user from clicking "back" and returning to protected page
  return token ? children : <Navigate to="/" replace />;
}

export default ProtectedRoute;
