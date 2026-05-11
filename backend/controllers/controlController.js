const Tenant = require("../models/Tenant");
const axios = require("axios");

const sendSMS = require("../utils/sms");
const { sendEmail } = require("../utils/email");

const ESP_IP = "http://192.168.0.116";


const formatPhone = (phone) => {
  if (!phone.startsWith("+")) return "+91" + phone;
  return phone;
};




exports.payRent = async (req, res) => {
  try {
    const t = await Tenant.findById(req.params.id);

    if (!t) return res.status(404).json({ msg: "Tenant not found " });

    t.rent_paid = true;
    t.electricity = "ON";
    t.water = "ON";

    await t.save();

    const msg = ` Rent Paid. Utilities Restored for Room ${t.room}`;

    if (t.phone) await sendSMS(formatPhone(t.phone), msg);
    if (t.email) await sendEmail(t.email, "Rent Paid", msg);

    res.json({ msg: "Rent Paid ", tenant: t });

  } catch (err) {
    console.log("payRent error ", err);
    res.status(500).json({ error: err.message });
  }
};




exports.cutSupply = async (req, res) => {
  try {
    const t = await Tenant.findById(req.params.id);

    if (!t) {
      return res.status(404).json({ msg: "Tenant not found " });
    }

    t.electricity = "OFF";
    t.water = "OFF";

  

     t.control_mode = "CUT";
    await t.save();

    try {
      await axios.get(`${ESP_IP}/off`, { timeout: 2000 });
    } catch (espErr) {
      console.log("ESP OFF failed:", espErr.message);
    }
    const msg = `Electricity &  Water CUT for Room ${t.room}`;

    try {
      if (t.phone) await sendSMS(formatPhone(t.phone), msg);
      if (t.email) await sendEmail(t.email, "Supply Cut", msg);
    } catch (alertErr) {
      console.log("Alert error ", alertErr.message);
    }

    return res.json({ msg, tenant: t });


  } catch (err) {
    console.log("CUT ERROR ", err.message);
    return res.status(500).json({ error: err.message });
  }
};




exports.restoreSupply = async (req, res) => {
  try {
    const t = await Tenant.findById(req.params.id);

    if (!t) {
      return res.status(404).json({ msg: "Tenant not found ❌" });
    }

    t.electricity = "ON";
    t.water = "ON";

    t.control_mode = "RESTORE";
await t.save();

    
    try {
      await axios.get(`${ESP_IP}/on`, );
    } catch (espErr) {
      console.log(" ESP ON failed:", espErr.message);
    }

     const msg = `Electricity & Water RESTORED for Room ${t.room}`;

    try {
      if (t.phone) await sendSMS(formatPhone(t.phone), msg);
      if (t.email) await sendEmail(t.email, "Supply Restored", msg);
    } catch (alertErr) {
      console.log("Alert error ", alertErr.message);
    }

    return res.json({ msg, tenant: t });


  } catch (err) {
    console.log("RESTORE ERROR ", err.message);
    return res.status(500).json({ error: err.message });
  }
};

exports.toggleDemo = async (req, res) => {
  try {
    const t = await Tenant.findById(req.params.id);
    if (!t) return res.status(404).json({ msg: "Not found" });

    t.control_mode = "DEMO";
    await t.save();
   const msg = `Grace Mode for Room ${t.room}`;

    try {
      if (t.phone) await sendSMS(formatPhone(t.phone), msg);
      if (t.email) await sendEmail(t.email, "Grace Mode is ON", msg);
    } catch (alertErr) {
      console.log("Alert error ", alertErr.message);
    }
    res.json({ msg: "DEMO MODE ENABLED", tenant: t });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};








exports.extendDue = async (req, res) => {
  try {
    const { days = 0, hours = 0, minutes = 0, seconds = 0 } = req.body;

    const t = await Tenant.findById(req.params.id);

    if (!t) return res.status(404).json({ msg: "Tenant not found ❌" });

    let baseTime = t.cutoff_time || t.due_date;

    if (!baseTime) {
      return res.status(400).json({ msg: "No base time ❌" });
    }

    let newTime = new Date(baseTime);

    newTime.setSeconds(
      newTime.getSeconds() +
        Number(seconds) +
        Number(minutes) * 60 +
        Number(hours) * 3600 +
        Number(days) * 86400
    );

    // ✅ update both
    t.due_date = newTime;
    t.cutoff_time = newTime;

    await t.save();

    res.json({
      msg: "Time Updated ⏳",
      new_time: newTime,
      tenant: t
    });

  } catch (err) {
    console.log("extendDue error ❌", err);
    res.status(500).json({ error: err.message });
  }
};