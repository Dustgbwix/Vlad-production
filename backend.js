const sqlite3 = require("sqlite3").verbose();
const express = require('express');
const db = new sqlite3.Database("feedback.db");
const app = express();
app.use(express.json());
app.use(express.static("."))
db.run(`
    CREATE TABLE IF NOT EXISTS feedback (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        message TEXT
    )
`);
app.post('/feedback', function(req, res) {
    let userMessage = req.body.message;
    db.run("INSERT INTO feedback (message) VALUES (?)", [userMessage]);
    console.log(userMessage);
    res.send("feedback received");
});
app.listen(3000, function() {
});