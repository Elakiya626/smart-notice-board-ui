import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
  try {

    const res = await API.post(
      "/auth/login",
      {
        email,
        password
      }
    );

    sessionStorage.setItem(
      "token",
      res.data.token
    );

    alert("Login Successful");

    navigate("/dashboard");

  } catch (err) {

    console.log(err);

    alert(
      err.response?.data?.message ||
      "Login Failed"
    );
  }
};

  return (
    <div style={styles.container}>

      <div style={styles.overlay}></div>

      <div style={styles.left}>

        <h1 style={styles.logo}>
          SMART NOTICE BOARD
        </h1>

        <p style={styles.subtitle}>
          AI-powered institutional communication platform
          for campuses, enterprises and smart displays.
        </p>

        <div style={styles.glow}></div>

      </div>

      <div style={styles.right}>

        <div style={styles.card}>

          <h2 style={styles.heading}>
            Welcome Back
          </h2>

          <p style={styles.smallText}>
            Login to continue managing notices
          </p>

          <input
            style={styles.input}
            placeholder="Institution Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={styles.button} onClick={login}>
            Access Dashboard
          </button>
<p
  style={styles.register}
  onClick={() => navigate("/register")}
>
  Create New Account
</p>
        </div>

      </div>

    </div>
  );
}

const styles = {

  container: {
    display: "flex",
    height: "100vh",
    background: "#020617",
    overflow: "hidden",
    fontFamily: "Poppins"
  },
 register: {
  marginTop: "20px",
  color: "#38bdf8",
  cursor: "pointer",
  textAlign: "center"
 },
 overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background:
      "radial-gradient(circle at top left, rgba(59,130,246,0.15), transparent 30%), radial-gradient(circle at bottom right, rgba(168,85,247,0.15), transparent 30%)"
  },

  left: {
    flex: 1,
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "80px",
    position: "relative",
    zIndex: 2
  },

  logo: {
    fontSize: "64px",
    lineHeight: "1.1",
    marginBottom: "20px",
    fontWeight: "700"
  },

  subtitle: {
    fontSize: "20px",
    color: "#94a3b8",
    maxWidth: "600px",
    lineHeight: "1.8"
  },

  glow: {
    width: "400px",
    height: "400px",
    background: "#2563eb",
    filter: "blur(140px)",
    position: "absolute",
    borderRadius: "50%",
    top: "50px",
    left: "100px",
    opacity: 0.3
  },

  right: {
    width: "500px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    zIndex: 2
  },

  card: {
    width: "380px",
    padding: "45px",
    borderRadius: "28px",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 20px 80px rgba(0,0,0,0.45)"
  },

  heading: {
    color: "white",
    fontSize: "32px",
    marginBottom: "8px"
  },

  smallText: {
    color: "#94a3b8",
    marginBottom: "30px"
  },

  input: {
    width: "100%",
    padding: "18px",
    marginBottom: "20px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    fontSize: "16px",
    outline: "none",
    boxSizing: "border-box"
  },

  button: {
    width: "100%",
    padding: "18px",
    border: "none",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s"
  }
};

