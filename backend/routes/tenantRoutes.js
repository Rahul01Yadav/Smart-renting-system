const router = require("express").Router();

const {
  addTenant,
  getTenants,
  getTenant,
  deleteTenant
} = require("../controllers/tenantController");


router.post("/:apartmentId", addTenant);


router.get("/:apartmentId", getTenants);


router.get("/single/:id", getTenant);


router.delete("/:id", deleteTenant);

module.exports = router;