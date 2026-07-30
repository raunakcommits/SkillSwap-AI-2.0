const express = require("express");

const router = express.Router();

const skillController = require("../controllers/skillController");

router.get("/", skillController.getSkills);

router.post("/add", skillController.addSkill);

router.get("/user/:id", skillController.getUserSkills);

module.exports = router;