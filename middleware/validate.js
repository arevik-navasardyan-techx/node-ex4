function validateSignUpFields(req, res, next) {
  console.log("In user verification");
  const { first_name, last_name, email, password } = req.body;
  if (!first_name || !last_name || !email || !password) {
    return res.status(400).json({ error: "Missing required guest fields" });
  }
  next();
}

function validateLoginFields(req, res, next) {
  console.log("In user login verification");
  const { email, password } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !password) {
    return res.status(400).json({ error: "Missing required guest fields" });
  }
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Wrong email format" });
  }
  next();
}

function validateGuest(req, res, next) {
  console.log("In verification middleware");
  const { first_name, last_name, email } = req.body;
  if (!first_name || !last_name || !email) {
    return res.status(400).json({ error: "Missing required guest fields" });
  }
  next();
}

function validateRoom(req, res, next) {
  const { room_number, floor, status } = req.body;
  if (!room_number || !floor || !status) {
    return res.status(400).json({ error: "Missing required room fields" });
  }
  if (!["available", "occupied", "maintenance"].includes(status)) {
    return res.status(400).json({ error: "Invalid room status" });
  }
  next();
}

function validateBooking(req, res, next) {
  const {
    guest_id,
    room_id,
    check_in_date,
    check_out_date,
    num_guests,
    status,
  } = req.body;
  if (
    !guest_id ||
    !room_id ||
    !check_in_date ||
    !check_out_date ||
    !num_guests ||
    !status
  ) {
    return res.status(400).json({ error: "Missing required booking fields" });
  }
  next();
}

module.exports = {
  validateSignUpFields,
  validateLoginFields,
  validateGuest,
  validateRoom,
  validateBooking,
};
