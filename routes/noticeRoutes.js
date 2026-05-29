const express = require("express");
const router = express.Router();
const Notice = require("../models/Notice");
const multer = require("multer");
const path = require("path");

// SET UP MULTER STORAGE
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

// CREATE NOTICE
router.post("/create", upload.fields([
  { name: "image", maxCount: 1 },
  { name: "file", maxCount: 1 }
]), async (req, res) => {

  const notice = new Notice({
    title: req.body.title,
    description: req.body.description,
    image: req.files?.image?.[0]?.filename || null,
    file: req.files?.file?.[0]?.filename || null
  });

  await notice.save();

  req.app.get("io").emit("notice-update");

  res.json(notice);
});

// GET ONLY PUBLISHED NOTICES (FOR DISPLAY SCREEN)
router.get("/public", async (req, res) => {

  const notices = await Notice.find({ status: "published" });

  res.json(notices);
});

// GET ALL NOTICES (FOR DASHBOARD)
router.get("/", async (req, res) => {

  const notices = await Notice.find();

  res.json(notices);
});

// UPDATE STATUS (PUBLISH / DRAFT)
router.put("/status/:id", async (req, res) => {

  const notice = await Notice.findById(req.params.id);

  notice.status = req.body.status;

  await notice.save();

  res.json(notice);
});

// DELETE NOTICE
router.delete("/:id", async (req, res) => {

  await Notice.findByIdAndDelete(req.params.id);

  res.json({ message: "Deleted" });
});

module.exports = router;