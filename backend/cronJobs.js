


const cron = require("node-cron");
const Tenant = require("./models/Tenant");
const autoCutSupply = require("./utils/autoCutSupply");
const { sendAlerts } = require("./utils/alerts");

console.log("Cron system started...");


cron.schedule("*/5 * * * * *", async () => {
  await autoCutSupply();
});



cron.schedule("* * * * *", async () => {
  try {
    const tenants = await Tenant.find();
    const now = new Date();

    for (let t of tenants) {

      if (t.rent_paid) continue;

      const due = new Date(t.due_date);
      const grace = new Date(t.grace_end);

      const diffDays = Math.ceil((due - now) / 86400000);

      
      if (diffDays === 1 && !t.alert_tomorrow_sent) {
        await sendAlerts(t, "Tomorrow is last day to pay rent");
        t.alert_tomorrow_sent = true;
        await t.save();
      }

     
      if (diffDays === 0 && !t.alert_today_sent) {
        await sendAlerts(t, "Today is last day to pay rent");
        t.alert_today_sent = true;
        await t.save();
      }

      
      if (now > due && now <= grace && !t.grace_alert_sent) {
        
        t.grace_alert_sent = true;
        await t.save();
      }

      
      if (now > grace && !t.final_alert_sent) {
        await sendAlerts(t, "Grace ended. Electricity & water CUT");
        t.final_alert_sent = true;
        await t.save();
      }
    }

  } catch (err) {
    console.log("Alert Cron Error ", err);
  }
});