const nodemailer = require("nodemailer");
const axios = require("axios");
const twilio = require("twilio");

const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH
);


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});


exports.sendAlerts = async (tenant, message) => {
  console.log("\n ALERT TRIGGERED");
  console.log("Tenant:", tenant);

  try {

    
    if (tenant.email) {
      try {
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: tenant.email,
          subject: "Rent Alert",
          text: message
        });

        console.log(" Email sent : ", tenant.email);
      } catch (emailErr) {
        console.log(" EMAIL FAILED");
        console.log("Reason:", emailErr.message);
        console.log("Full Error:", emailErr);
      }
    } else {
      console.log(" No email provided");
    }

const formatPhone = (phone) => {
  if (!phone) return null;

  let cleaned = phone.toString().trim();

 
  cleaned = cleaned.replace(/\s+/g, "").replace(/-/g, "");

  
  if (cleaned.startsWith("+")) return cleaned;

  
  if (cleaned.startsWith("0")) {
    cleaned = cleaned.substring(1);
  }

  
  return "+91" + cleaned;
};



if (tenant.phone) {
  try {
    const formattedPhone = formatPhone(tenant.phone);

    if (!formattedPhone) {
      console.log("Invalid phone format");
      return;
    }

    const res = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE,
      to: formattedPhone
    });

    console.log("SMS sent : ", formattedPhone);
    console.log("SID:", res.sid);

  } catch (smsErr) {
    console.log("SMS FAILED");

    console.log("Code:", smsErr.code);
    console.log("Message:", smsErr.message);

    
    if (smsErr.moreInfo) {
      console.log("More Info:", smsErr.moreInfo);
    }
  }

} else {
  console.log(" No phone number provided");
}

    
    try {
      await axios.post("http://localhost:5000/send-sms", {
        phone: tenant.phone,
        message: message
      });

      console.log("SMS queued for ESP32 ");
    } catch (espErr) {
      console.log("ESP32 QUEUE FAILED");
      console.log("Reason:", espErr.message);
    }

  } catch (err) {
    console.log("\n CRITICAL ERROR IN ALERT SYSTEM");
    console.log("Message:", err.message);
    console.log("Stack:", err.stack);
  }
};