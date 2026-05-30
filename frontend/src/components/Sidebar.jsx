import { Link } from "react-router-dom";
import {
  FiHome,
  FiPlusCircle,
  FiMonitor,
  FiLogOut
} from "react-icons/fi";

export default function Sidebar() {

  return (
    <div style={styles.sidebar}>

      <div>

        <h1 style={styles.logo}>
          SNB
        </h1>

        <p style={styles.small}>
          Smart Notice Board
        </p>

      </div>

      <div style={styles.links}>

        <Link style={styles.link} to="/dashboard">
          <FiHome /> Dashboard
        </Link>

        <Link style={styles.link} to="/add">
          <FiPlusCircle /> Add Notice
        </Link>

        <Link style={styles.link} to="/display">
          <FiMonitor /> Live Display
        </Link>

      </div>

      <button
        style={styles.logout}
        onClick={() => {
          sessionStorage.clear();
          window.location.href = "/";
        }}
      >
        <FiLogOut />
        Logout
      </button>

    </div>
  );
}

const styles = {

  sidebar: {
    width: "260px",
    height: "100vh",
    background: "#020617",
    color: "white",
    position: "fixed",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "30px",
    boxSizing: "border-box",
    borderRight: "1px solid rgba(255,255,255,0.05)"
  },

  logo: {
    fontSize: "42px",
    margin: 0,
    color: "#38bdf8"
  },

  small: {
    color: "#94a3b8"
  },

  links: {
    display: "flex",
    flexDirection: "column",
    gap: "18px"
  },

  link: {
    color: "white",
    textDecoration: "none",
    padding: "16px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.03)",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    transition: "0.3s"
  },

  logout: {
    padding: "16px",
    border: "none",
    borderRadius: "14px",
    background: "#ef4444",
    color: "white",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "16px"
  }
};