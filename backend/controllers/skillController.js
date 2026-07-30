const skillModel = require("../models/skillModel");

exports.getSkills = (req, res) => {

    skillModel.getAllSkills((err, results) => {

        if (err)
            return res.status(500).json(err);

        res.json(results);

    });

};

exports.addSkill = (req, res) => {

    const { userId, skillId, type } = req.body;

    skillModel.addUserSkill(userId, skillId, type, (err) => {

        if (err)
            return res.status(500).json(err);

        res.json({
            message: "Skill Added Successfully"
        });

    });

};

exports.getUserSkills = (req, res) => {

    const userId = req.params.id;

    skillModel.getUserSkills(userId, (err, results) => {

        if (err)
            return res.status(500).json(err);

        res.json(results);

    });

};