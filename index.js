import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB Not Connected", err);
  });
const Table=new mongoose.Schema({
    imageUrl:String,
    title:String,
    description:String,
    date:String,
    capacity:Number
});
const Token=new mongoose.Schema({
    firstName:String,
    secondName:String,
    email:String,
    password:String
})
const Event = mongoose.model("Event", Table);
const Event1 = mongoose.model("Event1", Token);
app.post("/event",async (req,res)=>{
    try{
    const Even=new Event(req.body);
    await Even.save();
    res.json({message:"Succefully added"});
}
    catch(err){
        console.log(err);
        res.status(500).json({err:err.message});
    }
})
app.get("/getevent" ,async (req,res)=>{
    console.log("Running getevent");
    try{
        const Get=await Event.find();
        if(Get.length>0){
            res.json({Get});
        }
        else{
            res.json({message:"No Items"});
        }
    }
    catch(err){
        res.status(500).json({err:err.message});

    }
})
app.post("/signup",async (req,res)=>{
    console.log("Backend file is running");
    try{
        const  user =  new Event1(req.body);
        await user.save();
        res.json({message:"User Saved"});
    }
    catch (err){
        res.status(500).json({error:err})
    }
})
app.post("/login" ,async (req,res)=>{
    console.log("chandra");
        const {email,pass}=req.body;
        const user1=await Event1.findOne({email,pass});
        if(user1){
            res.json({message:"Login sucessfully"})
        }
        else{
            return res.status(401).json({ message: "Invalid credentials" });
        }

})
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});
