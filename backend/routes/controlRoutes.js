const router = require("express").Router();
const c = require("../controllers/controlController");

router.post("/pay/:id", c.payRent);
router.post("/cut/:id", c.cutSupply);
router.post("/restore/:id", c.restoreSupply);
router.post("/demo/:id", c.toggleDemo);
router.post("/extend/:id", c.extendDue);

module.exports = router;