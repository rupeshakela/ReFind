const express = require("express");
const router = express.Router();
router.get("/buy",(req,res)=>{
    console.log("Hii this buyer");
    res.render("buy.ejs");
});

module.exports=router;