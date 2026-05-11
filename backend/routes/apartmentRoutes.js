const router = require("express").Router();
const Apartment = require("../models/Apartment");
const Tenant = require("../models/Tenant");


router.post("/", async (req, res) => {
  try {
    const { name, location } = req.body;

    if (!name) {
      return res.status(400).json({ msg: "Name required " });
    }

    const apt = await Apartment.create({ name, location });
    res.json(apt);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



router.get("/", async (req, res) => {
  try {
    const apartments = await Apartment.find().sort({ createdAt: -1 });

    const data = await Promise.all(
      apartments.map(async (apt) => {
        const tenants = await Tenant.find({ apartment: apt._id });

        const total = tenants.length;
        const paid = tenants.filter(t => t.rent_paid).length;
        const due = total - paid;

        return {
          ...apt._doc,
          total,
          paid,
          due
        };
      })
    );

    res.json(data);

  } catch (err) {
    console.log("ERROR IN GET APARTMENTS:", err);
    res.status(500).json({ error: err.message });
  }
});



router.get("/:id", async (req, res) => {
  try {
    const apt = await Apartment.findById(req.params.id);

    if (!apt) {
      return res.status(404).json({ msg: "Apartment not found " });
    }

    const tenants = await Tenant.find({ apartment: req.params.id })
      .sort({ createdAt: -1 });

    res.json({
      apartment: apt,
      tenants
    });

  } catch (err) {
    console.log("ERROR IN GET ONE APARTMENT:", err);
    res.status(500).json({ error: err.message });
  }
});



router.delete("/:id", async (req, res) => {
  try {
    await Tenant.deleteMany({ apartment: req.params.id });
    await Apartment.findByIdAndDelete(req.params.id);

    res.json({ msg: "Apartment & Tenants deleted " });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;