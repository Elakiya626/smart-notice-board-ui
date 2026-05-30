import { useState } from "react";
import API from "../api";

export default function AddNotice() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);

  const add = async () => {

    try {

      const token = sessionStorage.getItem("token");

      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);

      if (image) formData.append("image", image);
      if (file) formData.append("file", file);

      await API.post(
        "https://smart-notice-board-ui.onrender.com/notices/create",
        formData,
        {
          headers: {
            Authorization: token,
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Notice Added Successfully 🚀");

      setTitle("");
      setDescription("");
      setImage(null);
      setFile(null);

    } catch (err) {
      console.log(err);
      alert("Error adding notice");
    }
  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.title}>Create Notice</h1>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.textarea}
        />

        {/* IMAGE UPLOAD */}
        <label style={styles.label}>Upload Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          style={styles.file}
        />

        {/* PDF UPLOAD */}
        <label style={styles.label}>Upload PDF</label>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          style={styles.file}
        />

        <button onClick={add} style={styles.button}>
          Publish Notice
        </button>

      </div>

    </div>
  );
}

const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    fontFamily: "Poppins"
  },

  card: {
    width: "500px",
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.1)"
  },

  title: {
    color: "white",
    marginBottom: "20px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "none"
  },

  textarea: {
    width: "100%",
    padding: "12px",
    height: "100px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "none"
  },

  label: {
    color: "#cbd5e1",
    display: "block",
    marginBottom: "5px",
    marginTop: "10px"
  },

  file: {
    marginBottom: "15px",
    color: "white"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(135deg,#2563eb,#7c3aed)",
    border: "none",
    color: "white",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px"
  }
};