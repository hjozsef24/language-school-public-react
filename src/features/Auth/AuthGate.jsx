import { Navigate, Outlet } from "react-router-dom";
import useAuthContext from "./AuthContext/useAuthContext";

export default function AuthGate() {
  const { auth } = useAuthContext();

  if (auth === false) return <Navigate to="/bejelentkezes" />;
  return (
    <main className="authenticated">
      <Outlet />
    </main>
  );
}
