const Tenant = require("../models/Tenant");
const axios = require("axios");
const sendSMS = require("./sms");
const { sendEmail } = require("./email");


const ESP_IP = "http://192.168.0.116";
const autoCutSupply = async () => {
  try {
    const now = new Date();
    const tenants = await Tenant.find();

    for (let t of tenants) {

      const due = new Date(t.due_date);
      const grace = new Date(due.getTime() + 3 * 24 * 60 * 60 * 1000);

      if (t.control_mode === "DEMO") {

  const seconds = now.getSeconds();

  if (seconds % 10 < 5) {
    if (t.electricity !== "ON") {
      await axios.get(`${ESP_IP}/on`).catch(() => {});
      t.electricity = "ON";
      t.water = "ON";
    }
  } else {
    if (t.electricity !== "OFF") {
      await axios.get(`${ESP_IP}/off`).catch(() => {});
      t.electricity = "OFF";
      t.water = "OFF";
    }
  }

  await t.save();
  continue;
}

      if (t.control_mode === "RESTORE") continue;

      if (t.control_mode === "CUT") {
        if (t.electricity !== "OFF") {
          await axios.get(`${ESP_IP}/off`).catch(() => {});
          t.electricity = "OFF";
          t.water = "OFF";
          await t.save();
        }
        continue;
      }


      if (now > grace) {
        if (t.electricity !== "OFF") {
          await axios.get(`${ESP_IP}/off`).catch(() => {});
          t.electricity = "OFF";
          t.water = "OFF";
          await t.save();
        }
      }
    }

  } catch (err) {
    console.log("AutoCut Error ", err);
  }
};

module.exports = autoCutSupply;