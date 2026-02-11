const Room=require("../models/Room")

const allRooms= async(req,res)=>{
    const rooms= await Room.find()
    if(!rooms)
        res.send("not found")
    res.json(rooms)
}