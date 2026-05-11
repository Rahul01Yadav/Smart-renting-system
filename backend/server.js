


require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dns = require("dns");
const axios = require("axios");

const app = express();


const ESP_IP = "http://192.168.0.116"; 


const TEST_PHONE = "+919603518951"; 
const TEST_EMAIL = "k.rahulyadav1428@gmail.com"; 


const tenantRoutes = require("./routes/tenantRoutes");
const controlRoutes = require("./routes/controlRoutes");
const apartmentRoutes = require("./routes/apartmentRoutes");
const authRoutes = require("./routes/authRoutes");


const sendSMS = require("./utils/sms");
const { sendEmail } = require("./utils/email");

require("./cronJobs"); 


app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

dns.setServers(["1.1.1.1", "8.8.8.8"]);


app.use("/", authRoutes);


app.use("/apartment", apartmentRoutes);


app.use("/tenants", tenantRoutes);


app.use("/control", controlRoutes);


app.get("/test-email", async (req, res) => {
  try {
    await sendEmail(
      TEST_EMAIL,
      "⚡ Electricity & Water Alert",
      "This is a test email from SmartRent"
    );

    res.send("Email sent ✅");
  } catch (err) {
    console.log("Email error ❌", err.message);
    res.status(500).send("Email failed");
  }
});


app.get("/test-sms", async (req, res) => {
  try {
    await sendSMS(
      TEST_PHONE,
      "🚀 Test SMS from SmartRent"
    );

    res.send("SMS sent ✅");
  } catch (err) {
    console.log("SMS error ❌", err.message);
    res.status(500).send("SMS failed");
  }
});


app.get("/cut-all", async (req, res) => {
  try {
    
    try {
  const espRes = await axios.get(`${ESP_IP}/off`);
  console.log("ESP32 Response:", espRes.data);
} catch (espErr) {
  console.log("❌ ESP32 ERROR:", espErr.message);
}

   
    await sendSMS(TEST_PHONE, "⚡ Electricity & 🚿 Water CUT");
    await sendEmail(
      TEST_EMAIL,
      "SmartRent Alert",
      "⚡ Electricity & 🚿 Water CUT due to unpaid rent"
    );

    console.log("✅ Cut + Alert done");

    res.send("Cut + Alert sent ✅");
  } catch (err) {
    console.log("❌ Error:", err.message);
    res.status(500).send("Failed ❌");
  }
});


app.get("/restore-all", async (req, res) => {
  try {
    await axios.get(`${ESP_IP}/on`);

    await sendSMS(TEST_PHONE, "⚡ Electricity & 🚿 Water CUT ");
    await sendEmail(
      TEST_EMAIL,
      "SmartRent Alert",
      "⚡ Electricity & 🚿 Water CUT"
    );

    res.send("Restored + Alert sent ✅");
  } catch (err) {
    console.log("❌ Error:", err.message);
    res.status(500).send("Failed ❌");
  }
});


mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("DB Connected ✅");
    app.listen(process.env.PORT, () =>
      console.log("Server running 🚀")
    );
  })
  .catch(err => {
    console.log("DB Error ❌", err);
  });