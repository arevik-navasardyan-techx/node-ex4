const express = require("express");
const {
  validateSignUpFields,
  validateLoginFields,
} = require("../middleware/validate");
const controllerReg = require("../controllers/registrateUser.controller");
const controllerLog = require("../controllers/login.controller");

const router = express.Router();

console.log("In auth routes");

router.post("/signup", validateSignUpFields, controllerReg.createUser);
router.post("/login", validateLoginFields, controllerLog.login);

module.exports = router;
