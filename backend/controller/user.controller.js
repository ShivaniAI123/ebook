
import User from '../model/user.model.js';
import bcryptjs from 'bcryptjs';


export const contact=async(req,res)=>{
    try{
        const {fullname,email,password,mobilenumber}=req.body;
        const user=await User.findOne({email})
        if(user){
            return res.status(400).json({message:"your request is in process"})
        }

        const hashPassword =await bcryptjs.hash(password,10)
        const createdUser= new User({
            fullname:fullname,
            email:email,
            password:hashPassword,
            mobilenumber:mobilenumber
        })
        await createdUser.save()
        res.status(201).json({message:"our team contact you as soon as possible",user:{
            _id:createdUser._id,
            fullname:createdUser.fullname,
            email:createdUser.email
        }});
    }catch(error){
        console.log("Error:",error.message)
        res.status(500).json({message:"Internal server error"});
    }
};