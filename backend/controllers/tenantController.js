const Tenant = require("../models/Tenant");
const axios = require("axios");

const ESP_IP = "http://192.168.0.116";


exports.addTenant = async (req, res) => {
  try {
    const { name, room, phone, email, due_date } = req.body;
    const { apartmentId } = req.params;

    if (!name || !room || !due_date) {
      return res.status(400).json({ msg: "Required fields missing " });
    }

    
    const due = new Date(due_date);

    
    const graceEnd = new Date(due);
    graceEnd.setDate(graceEnd.getDate() + 3);

  
    const tenant = new Tenant({
      name,
      room,
      phone,
      email,
      due_date: due,       
      grace_end: graceEnd, 
      apartment: apartmentId,
      electricity: "ON",
      water: "ON",
      rent_paid: false
    });

    await tenant.save();

    
    await axios.get(`${ESP_IP}/on`);

    res.json({ msg: "Tenant Added ", tenant });

  } catch (err) {
    console.log("addTenant error ", err);
    res.status(500).json({ error: err.message });
  }
};


exports.getTenants = async (req, res) => {
  try {
    const { apartmentId } = req.params;

    const tenants = await Tenant.find({ apartment: apartmentId })
      .sort({ createdAt: -1 });

    res.json(tenants);

  } catch (err) {
    console.log("getTenants error ", err);
    res.status(500).json({ error: err.message });
  }
};



exports.getTenant = async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.params.id);

    if (!tenant) {
      return res.status(404).json({ msg: "Tenant not found " });
    }

    res.json(tenant);

  } catch (err) {
    console.log("getTenant error ", err);
    res.status(500).json({ error: err.message });
  }
};



exports.deleteTenant = async (req, res) => {
  try {
    await Tenant.findByIdAndDelete(req.params.id);
    res.json({ msg: "Tenant Deleted " });

  } catch (err) {
    console.log("deleteTenant error ", err);
    res.status(500).json({ error: err.message });
  }
};