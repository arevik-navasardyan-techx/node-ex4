const express = require("express");
const { validateSignUpFields } = require("../middleware/validate");
const controllerReg = require("../controllers/registrateUser.controller");

const router = express.Router();

console.log("In auth routes");

router.get("/signup", validateSignUpFields, controllerReg.createUser);
router.get("/login", controller.getAll);

module.exports = router;
