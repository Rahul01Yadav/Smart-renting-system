const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  name: String,
  room: String,
  phone: String,
  email: String,

  apartment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Apartment",
    required: true
  },

  rent_paid: {
    type: Boolean,
    default: false
  },

  due_date: {
    type: Date,
    required: true
  },

  cutoff_time: {
    type: Date,
    default: null
  },
  control_mode: {
  type: String,
  enum: ["CUT", "RESTORE", "GRACE", "DEMO"],
  default: "RESTORE"
},

  
  alert_tomorrow_sent: { type: Boolean, default: false },
  alert_today_sent: { type: Boolean, default: false },
  final_alert_sent: { type: Boolean, default: false },



  
  electricity: {
    type: String,
    enum: ["ON", "OFF"],
    default: "ON"
  },

  water: {
    type: String,
    enum: ["ON", "OFF"],
    default: "ON"
  }

}, { timestamps: true });

module.exports = mongoose.model("Tenant", schema);