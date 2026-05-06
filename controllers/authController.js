const user = require("../models/userModel");

const login = (req, res) => {

    console.log(req.body);
    console.log(user);

    const { username, password } = req.body;

    if (
        username === user.username &&
        password === user.password
    ) {
        req.session.user = username;

        return res.send("Login Successful");
    }

    res.status(401).send("Invalid Credentials");
};

const dashboard = (req, res) => {
    res.send(`Welcome ${req.session.user}`);
};

const logout = (req, res) => {
    req.session.destroy(() => {
        res.send("Logged out successfully");
    });
};

module.exports = {
    login,
    dashboard,
    logout
};