const db = require("../config/database");

const addUserSkill = (userId, skillId, type, callback) => {

    const sql = `
        INSERT INTO user_skills (user_id, skill_id, type, level)
        VALUES (?, ?, ?, 'Beginner')
    `;

    db.query(sql, [userId, skillId, type], callback);
};

const getAllSkills = (callback) => {
    db.query("SELECT * FROM skills", callback);
};

const getUserSkills = (userId, callback) => {

    const sql = `
        SELECT skills.name, user_skills.type
        FROM user_skills
        JOIN skills
        ON user_skills.skill_id = skills.id
        WHERE user_skills.user_id = ?
    `;

    db.query(sql, [userId], callback);
};

module.exports = {
    addUserSkill,
    getAllSkills,
    getUserSkills
};