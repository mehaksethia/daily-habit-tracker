const express = require("express");
const mongoose = require("mongoose");
const Habit = require("./models/Habit");

const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/habitDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.get("/habits", async (req,res)=>{
    const habits = await Habit.find();
    res.json(habits);
});

app.post("/add", async (req,res)=>{
    const habit = new Habit({
        name:req.body.name
    });
    await habit.save();
    res.json({success:true});
});

app.post("/complete/:id", async (req,res)=>{
    const habit = await Habit.findById(req.params.id);
    habit.streak += 1;
    habit.completed = true;
    await habit.save();
    res.json({success:true});
});

app.delete("/delete/:id", async (req,res)=>{
    await Habit.findByIdAndDelete(req.params.id);
    res.json({success:true});
});

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});