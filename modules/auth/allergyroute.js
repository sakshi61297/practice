const express = require("express");
const router = express.Router();
const allergyController = require("./allergycontroller");
router.post("/create", allergyController.createAllergy);
router.get("/", allergyController.getAllAllergies);
router.get("/:id", allergyController.getAllergyById);
router.put("/:id", allergyController.updateAllergy);
router.delete("/:id", allergyController.deleteAllergy);

module.exports = router;