const express = require("express");
const router = express.Router();
const {
  newUser,
  listUsers,
  listProfiles,
} = require("../controllers/userController");

router.post("/create-user", newUser);

router.get("/list-users", listUsers);

router.post("/list-profiles", listProfiles);

module.exports = router;
