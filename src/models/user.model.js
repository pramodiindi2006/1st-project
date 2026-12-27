import mongoose,{Schema} from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt, { compare } from "bcrypt";

const userSchema=new Schema(
    {
        username:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true,
            index:true
        },
        email:{
             type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true,
            index:true
        },
        fullname:{
            type:String,
            required:true,
            trim:true,
            index:true
        },
        avatar:{
            type:String,
            required:true
        },
        coverimage:{
            type:String,
            required:true
        },
        watchhistory:{
            type:Schema.Types.ObjectId,
            ref:"video"
        },
        password:{
            type:String,
            required:true
        },
        refreshtoken:{
            type:String
        }


    },{timestamps:true}
)

userSchema.pre("save",async function(next) { 
    if(!this.isModified("password"))  return next();                                                 ///this is used to hash password befoer it is saved this is called as prehook
    this.password=bcrypt.hash(this.password,10)
    next()
 })


 userSchema.methods.isPasswordcorrect=async function(password){
    return await bcrypt.compare(password,this.password)
 }

userSchema.method.generateAccessToken=function(){
   return jwt.sign(
        {
            _id:this._id,
            email:this.email,
            username:this.username,
            fullname:this.fullname
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresin:process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}
userSchema.method.generateRefreshToken=function(){
    return jwt.sign(
        {
            _id:this._id,
            email:this.email,
            username:this.username,
            fullname:this.fullname
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresin:process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

export const User=mongoose.model("User",userSchema)