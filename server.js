const express = require("express");
const mysql = require("mysql2");
const app = express();
app.use(express.json());
require("dotenv").config();

const db =mysql.createConnection({
    host:"localhost" ,
    user: "root" ,
    password: "sakshi@2002" ,
    database: "Allergies"
});

db.connect(err => {
    if (err) throw err;
    console.log("Database connected");
});


app.post("/addUser" , (req , res) => {
    const {name, email } = req.body;
const sql = "insert into user_section(name,email) values (?, ?)";
db.query(sql, [name, email], (err, result) => {
    if(err) throw err;
    res.send("user added");
});
});
app.post("/addAllergies" , (req , res) => {
    const {allergy_name } = req.body;
const sql = "insert into allergy(allergy_name) values (?)";
db.query(sql, [allergy_name], (err, result) => {
    if(err) throw err;
    res.send("allergies added");
});
});
app.post("/adduserAllergies" , (req , res) => {
    const {user_id , allergy_id} = req.body;
const sql = "insert into allergies(user_id , allergy_id) values (?,?)";
db.query(sql, [user_id , allergy_id], (err, result) => {
    if(err) throw err;
    res.send("allergies assigned to user");
});
});

app.listen(5000, () => {
    
    console.log("server running on port 5000");
});