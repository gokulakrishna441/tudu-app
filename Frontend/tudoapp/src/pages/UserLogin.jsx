import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { setCredentials } from "../redux/authSlice";
import "./UserLogin.css";
// import BackButton from "../components/BackButton";

export default function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
        loginType: "user",
      });

      if (res.data.user.role !== "user") {
        alert("Admin cannot login here");
        return;
      }

      dispatch(setCredentials(res.data));
      navigate("/todos"); // ✅ correct
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-page">
    <form onSubmit={handleLogin}>
      <h2>User Login</h2>

      <input
        type="email"
        value={email}
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        value={password}
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>
    </form>
    </div>
  );
}
