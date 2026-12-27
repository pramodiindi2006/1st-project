import { asyncHandler } from  "../utils/asynchandler.js";
import { ApiError } from "../utils/apierror.js";
import { User } from "../models/user.model.js";
import { uploadoncloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";


 
const registeruser=asyncHandler(async(req,res)=>{
 //get user detailed from frontend
 //validation user credential -not empty
 //check if user alredy exist
 //check for images and avatar
 //upload them to cloudinary
 //create a user object - create entry in db
 //remove password and refresh token from respones
 //check for user creation
 //return responsee

const {fullname,email,username,password}=req.body;
console.log("email",email);

if(fullname===""){
    throw new ApiError(400,"fullname is required");
}

if(email===""){
    throw new ApiError(400,"email is required");
}
if(password===""){
    throw new ApiError(400,"passwoed is required");
}

const existuser=User.findOne({
    $or:[{username},{email}]
})

if(existuser) {
    throw new ApiError(409,"User already exits");
}

const avatarlocalpath=req.files?.avatar[0]?.path;
const coverimagelocalpath=req.files?.coverimage[0]?.path;

if(!avatarlocalpath){
    throw new ApiError(400,"Avatar is required")
}

const avatar=await uploadoncloudinary(avatarlocalpath)
const coverimage=await uploadoncloudinary(coverimagelocalpath)

if(!avatar){  
      throw new ApiError(400,"Avatar is required")
    }

    if(!coverimage){  
      throw new ApiError(400,"coverimage is required")
    }


   const user= await User.create({
        fullname,
        avatar:avatar.url,
        coverimage : coverimage?.url||"",
        email,
        password,
        username
    })

   const createduser=await User.findbyID(user._id).select(
    "-password -refreshtoken"
   )

   if(!createduser){
    throw new ApiError(500,"Something went wrong")
   }

return res.status(201).json(
    new ApiResponse(200,createduser,"User created successfully")
)


})


export{registeruser}