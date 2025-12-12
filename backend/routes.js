const express = require("express");
const { apiHealthCheck, getAllEvents } = require("./controllers");
const router = express.Router();

router.get("/health", apiHealthCheck);
router.get("/events", getAllEvents);
// router.get("/events/:id", getSingleEvent);
// router.post("/events", createEvent);
// router.get("/search?", searchEvents);

module.exports = router;
