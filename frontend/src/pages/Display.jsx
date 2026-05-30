import { useEffect, useState } from "react";
import API from "../api";
import { motion } from "framer-motion";
import { io } from "socket.io-client";
import { useRef } from "react";

export default function Display() {

    //const socket = io("https://smart-notice-board-ui.onrender.com");
    const socketRef = useRef(null);
  const [notices, setNotices] = useState([]);
  const [time, setTime] = useState("");

  const loadNotices = () => {

    API.get("https://smart-notice-board-ui.onrender.com/notices/public")
      .then((res) => setNotices(res.data));

  };

  useEffect(() => {

    loadNotices();

    const interval = setInterval(loadNotices, 10000);

    return () => clearInterval(interval);

  }, []);

  useEffect(() => {

  loadNotices();

  socketRef.current = io("https://smart-notice-board-ui.onrender.com");

  socketRef.current.on("notice-update", () => {
    loadNotices();
  });

  return () => socketRef.current.disconnect();

}, []);
  useEffect(() => {

    const clock = setInterval(() => {

      const now = new Date();

      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      );

    }, 1000);

    return () => clearInterval(clock);

  }, []);

  return (

    <div style={styles.container}>

      <div style={styles.topBar}>

        <h1 style={styles.logo}>
          SMART NOTICE BOARD
        </h1>

        <div style={styles.clock}>
          {time}
        </div>

      </div>

      <div style={styles.noticeArea}>

        {notices.map((notice, index) => (

          <motion.div
            key={notice._id}
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            style={styles.card}
          >

            <div style={styles.live}>
              LIVE
            </div>

            <h2 style={styles.title}>
              {notice.title}
            </h2>

            <p style={styles.desc}>
              {notice.description}
            </p>

          </motion.div>

        ))}

      </div>

      <div style={styles.footer}>
        Powered by Smart Institutional Display System
      </div>

    </div>

  );
}

const styles = {

  container: {
    minHeight: "100vh",
    background: "#020617",
    color: "white",
    padding: "40px",
    fontFamily: "Poppins",
    overflow: "hidden"
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "50px"
  },

  logo: {
    fontSize: "42px",
    color: "#38bdf8"
  },

  clock: {
    fontSize: "28px",
    background: "rgba(255,255,255,0.08)",
    padding: "14px 22px",
    borderRadius: "16px"
  },

  noticeArea: {
    display: "flex",
    flexDirection: "column",
    gap: "30px"
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "24px",
    padding: "40px",
    backdropFilter: "blur(20px)",
    position: "relative",
    overflow: "hidden"
  },

  live: {
    position: "absolute",
    top: "20px",
    right: "20px",
    background: "#22c55e",
    padding: "8px 16px",
    borderRadius: "40px",
    fontSize: "14px"
  },

  title: {
    fontSize: "42px",
    marginBottom: "20px"
  },

  desc: {
    fontSize: "24px",
    lineHeight: "1.8",
    color: "#cbd5e1"
  },

  footer: {
    position: "fixed",
    bottom: "20px",
    left: "40px",
    color: "#64748b"
  }
};