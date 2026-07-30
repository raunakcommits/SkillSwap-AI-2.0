import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

    const [skills, setSkills] = useState([]);
    const [userSkills, setUserSkills] = useState([]);

    const [skillId, setSkillId] = useState("");
    const [type, setType] = useState("TEACH");

    useEffect(() => {
        loadSkills();
        loadUserSkills();
    }, []);

    const loadSkills = async () => {
        const res = await api.get("/skills");
        setSkills(res.data);
    };

    const loadUserSkills = async () => {
        const res = await api.get(`/skills/user/${user.id}`);
        setUserSkills(res.data);
    };

    const addSkill = async () => {

        if (!skillId) {
            alert("Select a skill");
            return;
        }

        await api.post("/skills/add", {
            userId: user.id,
            skillId,
            type
        });

        alert("Skill Added!");

        loadUserSkills();

    };

    return (

        <div style={{ padding: 40 }}>

            <h1>Welcome {user.name} 👋</h1>

            <hr />

            <h2>Add Skill</h2>

            <select
                value={skillId}
                onChange={(e) => setSkillId(e.target.value)}
            >

                <option value="">Select Skill</option>

                {skills.map(skill => (

                    <option
                        key={skill.id}
                        value={skill.id}
                    >
                        {skill.name}
                    </option>

                ))}

            </select>

            <br /><br />

            <select
                value={type}
                onChange={(e) => setType(e.target.value)}
            >

                <option value="TEACH">Teach</option>

                <option value="LEARN">Learn</option>

            </select>

            <br /><br />

            <button onClick={addSkill}>
                Add Skill
            </button>

            <hr />

            <h2>My Skills</h2>

            {userSkills.map((skill, index) => (

                <div key={index}>

                    {skill.name} ({skill.type})

                </div>

            ))}

        </div>

    );

}

export default Dashboard;