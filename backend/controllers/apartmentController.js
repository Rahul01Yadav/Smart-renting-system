const Apartment = require("../models/Apartment");
const Tenant = require("../models/Tenant");


exports.addApartment = async (req, res) => {
  try {
    const { name, location } = req.body;

    if (!name) {
      return res.status(400).json({ msg: "Apartment name required ❌" });
    }

    const apartment = new Apartment({ name, location });
    await apartment.save();

    res.json({ msg: "Apartment Added ", apartment });

  } catch (err) {
    console.log("addApartment error ", err);
    res.status(500).json({ error: err.message });
  }
};



exports.getApartments = async (req, res) => {
  try {
    const apartments = await Apartment.find().sort({ createdAt: -1 });

    res.json(apartments);

  } catch (err) {
    console.log("getApartments error ", err);
    res.status(500).json({ error: err.message });
  }
};



exports.getApartmentWithTenants = async (req, res) => {
  try {
    const { id } = req.params;

    const apartment = await Apartment.findById(id);
    if (!apartment) {
      return res.status(404).json({ msg: "Apartment not found " });
    }

    const tenants = await Tenant.find({ apartment: id }).sort({ createdAt: -1 });

    res.json({
      apartment,
      tenants
    });

  } catch (err) {
    console.log("getApartmentWithTenants error ", err);
    res.status(500).json({ error: err.message });
  }
};



exports.deleteApartment = async (req, res) => {
  try {
    const { id } = req.params;

    const apartment = await Apartment.findById(id);
    if (!apartment) {
      return res.status(404).json({ msg: "Apartment not found " });
    }

    
    await Tenant.deleteMany({ apartment: id });

    
    await Apartment.findByIdAndDelete(id);

    res.json({ msg: "Apartment & Tenants Deleted " });

  } catch (err) {
    console.log("deleteApartment error ", err);
    res.status(500).json({ error: err.message });
  }
};