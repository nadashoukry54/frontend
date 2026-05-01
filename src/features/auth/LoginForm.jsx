import { useState } from "react";
import { login as loginAPI } from "./authService";
// import { useAuth } from "../../context/AuthContext";
import { useAuthReducer } from "../../context/AuthContextReducer";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const { login } = useAuth();
  const { login } = useAuthReducer();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Clicked ME!");
    try {
      setLoading(true);
      const data = await loginAPI({ email, password });

      // // save token  Session 3
      // localStorage.setItem("token", data);

      // session 4 ContextAPI & useReducer
      login(data);
      setLoading(false);
      // redirect
      // window.location.href = "/profile";
      navigate("/profile");
    } catch (err) {
      setLoading(false);
      console.log(err.message);
      setError("Invalid email or password");
    }
  };

  if (loading)
    return (
      <div>
        <h2>Loading............</h2>
      </div>
    );
  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button style={{ marginTop: "15px" }} type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
