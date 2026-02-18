import { useNavigate } from "react-router-dom";
import "./LoginSelector.css";

export default function LoginSelector() {
  const navigate = useNavigate();

  return (
    <div className="loginSelector" style={{ textAlign: "center" }}>
      <h1>Welcome to TodoApp</h1>
      <p>Please select login type</p>

      <button
        onClick={() => navigate("/login/user")}
        style={{ marginRight: "0px", marginBottom: "10px" }}
      >
        User Login
      </button>

      <button onClick={() => navigate("/login/admin")}>
        Admin Login
      </button>
    </div>
  );
}
