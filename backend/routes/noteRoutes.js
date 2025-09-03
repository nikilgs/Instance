const express = require('express')
const router = express.Router();

const notes = [
    {id:1, title:"learn axios", content:"setup axios instance in react"},
    {id:2, title:"Refactor Mern", content:"Separate routes/controllers/models"}
];
 router.get("/",(req,res) =>{
    res.json(notes);
 });
 module.exports = router;