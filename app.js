const express = require("express");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

let members = [
    { id: 1, name: "John" },
    { id: 2, name: "Maria" },
    { id: 3, name: "Alex" }
];

let tasks = [
    {
        id: 1,
        title: "Create homepage",
        description: "Design the team homepage",
        memberId: 1,
        status: "In Progress"
    },
    {
        id: 2,
        title: "Create database",
        description: "Set up the database",
        memberId: 2,
        status: "Pending"
    }
];

// Dashboard
app.get("/", (req, res) => {
    res.render("index", {
        tasks,
        members
    });
});

// Add task
app.post("/tasks/add", (req, res) => {
    const { title, description, memberId } = req.body;

    if (title.trim() === "") {
        return res.redirect("/");
    }

    tasks.push({
        id: Date.now(),
        title,
        description,
        memberId: Number(memberId),
        status: "Pending"
    });

    res.redirect("/");
});

// Update task status
app.post("/tasks/status/:id", (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (task) {
        task.status = req.body.status;
    }

    res.redirect("/");
});

// Delete task
app.post("/tasks/delete/:id", (req, res) => {
    tasks = tasks.filter(t => t.id !== Number(req.params.id));

    res.redirect("/");
});

// Members page
app.get("/members", (req, res) => {
    res.render("members", {
        members
    });
});

// Add member
app.post("/members/add", (req, res) => {
    const { name } = req.body;

    if (name.trim() !== "") {
        members.push({
            id: Date.now(),
            name
        });
    }

    res.redirect("/members");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});