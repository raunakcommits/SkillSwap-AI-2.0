function Dashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div style={{ padding: "40px" }}>
            <h1>Welcome, {user?.name} 👋</h1>

            <p>Email: {user?.email}</p>

            <hr />

            <h2>SkillSwap AI</h2>

            <button>Add Skills</button>

            <br /><br />

            <button>Search Users</button>

            <br /><br />

            <button>Profile</button>

            <br /><br />

            <button>Logout</button>

        </div>
    );
}

export default Dashboard;