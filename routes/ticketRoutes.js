const express = require("express");
const router = express.Router();
const { newTicket } = require("../controllers/ticketController");

router.post("/create-ticket", newTicket);

module.exports = router;
