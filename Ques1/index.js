const express = require("express");
const app = express();
const PORT = 8000;

app.use(express.json());

const users = [
    {id : 1, name : "Aman"},
    {id : 2, name : "Vishwakarma"},
    {id : 3, name : "Raj"},
    {id : 4, name : "Mohit"},
    {id : 5, name : "Jatin"},
    {id : 6, name : "Somu"}
];

// Home route
app.get("/", (req, res) => {
    res.send("Hello Aman, your server started");
});

// Get all users
app.get("/users", (req, res) => {
    res.json(users);
});

// Get user by ID
app.get("/users/:id", (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (user) {
        res.json({ user, message: "user found" });
    } else {
        res.status(404).json({ message: "user not found" });
    }
});

// Add new user
app.post("/users", (req, res) => {
    const { id, name } = req.body;
    users.push({ id, name });
    res.json({ message: "User added", users });
});

// Delete user by ID
app.delete("/deleteusers/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index !== -1) {
        const deletedUser = users.splice(index, 1);
        res.json({ message: "User deleted", user: deletedUser[0] });
    } else {
        res.status(404).json({ message: "user not found" });
    }
});

// Start server
app.listen(PORT, () => console.log(`Server Started on port ${PORT}`));
