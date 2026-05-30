import Sidebar from "./Sidebar";

export default function Layout({ children }) {

  return (
    <div style={styles.wrapper}>

      <Sidebar />

      <div style={styles.content}>
        {children}
      </div>

    </div>
  );
}

const styles = {

  wrapper: {
    display: "flex",
    background: "#0f172a",
    minHeight: "100vh"
  },

  content: {
    marginLeft: "260px",
    width: "100%",
    padding: "40px",
    color: "white"
  }
};