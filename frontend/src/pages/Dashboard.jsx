import { useEffect, useState, useRef } from "react";
import Layout from "../components/Layout";
import API from "../api";
import { io } from "socket.io-client";

export default function Dashboard() {

  const [notices, setNotices] = useState([]);
  const socketRef = useRef(null);
  const [online, setOnline] = useState(false);

  // SAFE LOAD FUNCTION
  const loadNotices = () => {
    API.get("https://smart-notice-board-ui.onrender.com/notices")
      .then((res) => setNotices(res.data || []))
      .catch((err) => console.log(err));
  };

  useEffect(() => {

    loadNotices();

    socketRef.current = io("https://smart-notice-board-ui.onrender.com");

    socketRef.current.on("connect", () => {
      setOnline(true);
    });

    socketRef.current.on("disconnect", () => {
      setOnline(false);
    });

    socketRef.current.on("notice-update", () => {
      loadNotices();
    });

    return () => {
      socketRef.current.disconnect();
    };

  }, []);

  return (

    <Layout>

      <div style={styles.top}>
        <div>
          <h1 style={styles.title}>HR Control Center</h1>
          <p style={styles.subtitle}>
            Manage institutional communications
          </p>
        </div>
      </div>

      {/* STATUS */}
      <div style={{ color: online ? "lime" : "red", marginBottom: "20px" }}>
        ● {online ? "LIVE SYSTEM ACTIVE" : "OFFLINE"}
      </div>

      {/* STATS */}
      <div style={styles.stats}>

        <div style={styles.statCard}>
          <h2>{notices.length}</h2>
          <p>Total Notices</p>
        </div>

        <div style={styles.statCard}>
          <h2>LIVE</h2>
          <p>Display Status</p>
        </div>

        <div style={styles.statCard}>
          <h2>24/7</h2>
          <p>Pi Monitoring</p>
        </div>

      </div>

      {/* NOTICES */}
      <div style={styles.noticeGrid}>

        {notices.map((notice) => {

          const status = notice.status || "published";

          return (
            <div key={notice._id} style={styles.card}>

              {/* STATUS BADGE */}
              <div
                style={{
                  ...styles.badge,
                  background: status === "published" ? "#22c55e" : "#f59e0b"
                }}
              >
                {status.toUpperCase()}
              </div>

              <h2>{notice.title}</h2>

              <p style={styles.desc}>
                {notice.description}
              </p>

              {/* ACTION BUTTONS */}
              <div style={styles.actions}>

                <button
                  style={styles.publishBtn}
                  onClick={async () => {
                    await API.put(
                      `https://smart-notice-board-ui.onrender.com/notices/status/${notice._id}`,
                      {
                        status: status === "published" ? "draft" : "published"
                      }
                    );
                    loadNotices();
                  }}
                >
                  {status === "published" ? "Move to Draft" : "Publish"}
                </button>

                <button
                  style={styles.deleteBtn}
                  onClick={async () => {
                    await API.delete(
                      `https://smart-notice-board-ui.onrender.com/notices/${notice._id}`
                    );
                    loadNotices();
                  }}
                >
                  Delete
                </button>

              </div>

            </div>
          );
        })}

      </div>

    </Layout>
  );
}

const styles = {

  top: {
    marginBottom: "40px"
  },

  title: {
    fontSize: "42px",
    marginBottom: "10px"
  },

  subtitle: {
    color: "#94a3b8"
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "20px",
    marginBottom: "40px"
  },

  statCard: {
    background: "rgba(255,255,255,0.05)",
    padding: "30px",
    borderRadius: "24px",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.05)"
  },

  noticeGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
    gap: "25px"
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: "24px",
    padding: "30px",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.06)",
    position: "relative",
    overflow: "hidden"
  },

  badge: {
    width: "fit-content",
    padding: "8px 16px",
    borderRadius: "40px",
    marginBottom: "20px",
    fontSize: "14px",
    color: "white"
  },

  desc: {
    color: "#cbd5e1",
    lineHeight: "1.8"
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "20px"
  },

  publishBtn: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    background: "#3b82f6",
    color: "white"
  },

  deleteBtn: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    background: "#ef4444",
    color: "white"
  }
};