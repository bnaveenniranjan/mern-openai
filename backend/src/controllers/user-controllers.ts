import { Request, Response, NextFunction } from "express";
import {hash, compare} from "bcrypt";
import User from "../models/User.js";
import jwt, { SignOptions } from "jsonwebtoken";

export const createToken = (id:string, email:string, expiresIn:SignOptions["expiresIn"]) => {
    const payload = {id, email};
    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {expiresIn});
    return token;
};

export const getAllUsers = async (
    req:Request,
    res:Response,
    next:NextFunction
) => {
    try{
        // get all users
        const users = await User.find();
        return res.status(200).json({message:"OK",users})
        }catch(error){
        console.log(error);
        return res.status(200).json({message:"ERROR",cause:(error as Error).message});
       }
    };

export const UserSignup = async (
    req:Request,
    res:Response,
    next:NextFunction
) => {
    try{
        // all signup
        const { name, email, password } = req.body;
        const hashedPassword = await hash(password, 10);
        const users = new User({name,email,password: hashedPassword});
        await users.save();
        return res.status(201).json({message:"OK",id:users._id.toString()});
        }catch(error){
        console.log(error);
        return res.status(200).json({message:"ERROR",cause:(error as Error).message});
       }
    };

    export const UserLogin = async (
    req:Request,
    res:Response,
    next:NextFunction
) => {
    try{
        // user login
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(401).send("User not registered");
        }
        const isPasswordCorrect = await compare(password, user.password);
        if(!isPasswordCorrect){
            return res.status(403).send("Incorrect Password");
        }

    res.clearCookie("")

        const token = createToken(user._id.toString(), user.email,"7d");
        const expires = new Date();
        expires.setDate(expires.getDate() + 7);
        res.cookie("auth_token", token, {
            path: "/",
            domain: "localhost",
            expires,
            httpOnly: true,
            signed: true,
        });
  
        return res.status(200).json({message:"OK",id:user._id.toString()});
    }catch(error){
        console.log(error);
        return res.status(200).json({message:"ERROR",cause:(error as Error).message});
    }
}