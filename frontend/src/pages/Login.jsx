import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";

export default function Login() {
  const dispatch = useDispatch();

  const handleLoginAsUser = () => {
    dispatch(login({ name: "John Doe", role: "user" }));
  };

  const handleLoginAsAdmin = () => {
    dispatch(login({ name: "Admin", role: "admin" }));
  };

  return (
    <div className="p-4">
      <h2>Login Page</h2>
      <button onClick={handleLoginAsUser}>Login as User</button>
      <button onClick={handleLoginAsAdmin}>Login as Admin</button>
    </div>
  );
}
