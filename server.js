const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);

const io = new Server(server, {
  cors({
  origin: ["http://localhost:3000", "https://your-frontend.vercel.app"],
  credentials: true
})
});
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server started on ${PORT}`);
});
app.set("io", io);
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.use("/auth", require("./routes/authRoutes"));
app.use("/notices", require("./routes/noticeRoutes"));
app.use("/uploads", express.static("uploads"));
server.listen(5000, () => {
  console.log("Server started on port 5000");
});
