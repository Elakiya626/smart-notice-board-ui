const mongoose = require("mongoose");

const NoticeSchema = new mongoose.Schema({

  title: String,
  description: String,

  status: {
    type: String,
    default: "published"
  },

  image: String,   // NEW
  file: String,    // NEW (PDF)

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Notice", NoticeSchema);