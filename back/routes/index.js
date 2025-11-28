const express = require("express");
const router = express.Router();
const path = require("path");
const pool = require("../db/index.js");
router.use(express.static("public")); 



router.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/login.html"))
    console.log("login")
})

router.get("/register",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/register.html"))
    console.log("register")
})


router.post("/createUser",async (req,res)=>{
    const {Name,FirstName,Email,Password} = req.body;
    console.log(Name,FirstName,Email,Password)
    const [rows,fields] = await pool.query("SELECT * FROM user WHERE email = ? AND password = ?",[Email,Password]);
    if (rows.length == 0){
        const result = await pool.query("INSERT INTO user (name,firstname,email,password) VALUES (?,?,?,?)",[Name,FirstName,Email,Password]);
        res.json({message: "true"});
    }else if(rows.length != 0){
        res.json({message: "false"})
    }
    //const result = await pool.query("INSERT INTO user (name,firstname,email,password) VALUES (?,?,?,?)",[Name,FirstName,Email,Password]);
    //res.json({result});
})

router.post("/verifUser",async (req,res)=>{
    const {Email,Password} = req.body;
    const [rows,fields] = await pool.query("SELECT * FROM user WHERE email = ? AND password = ?",[Email,Password]);
    //res.send(rows[0])
    console.log(rows);
    if (rows.length == 0){
        res.json(null);
    }else{
        res.json(rows[0]["id"]);
    }
})

router.get("/user/:id",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/user.html"));
    //console.log("user");
})


router.put("/addTask/:id",async (req,res)=>{
    const userId = req.params.id;
    const {title,description,due_time} = req.body;
    console.log(title,description,due_time,userId)
    const [result] = await pool.query("INSERT INTO todo (title,description,due_time,user_id) VALUES (?,?,?,?)",[title,description,due_time,userId])
    res.json({ id: result.insertId, title,description,due_time,user_id: userId});
});

router.put("/chargement/:id",async (req,res)=>{
    const id = req.params.id;
    const [result] = await pool.query("SELECT * FROM todo WHERE user_id = ?",[id]);
    res.json(result);

})

router.put("/deleteTask/:id",async(req,res)=>{
    const userId = req.params.id;
    const {task} = req.body;
    const [result] = await pool.query("DELETE FROM todo WHERE user_id = ? AND title = ? LIMIT 1",[userId,task]); 
    console.log(task);
    res.json({result});
})

module.exports=router;
