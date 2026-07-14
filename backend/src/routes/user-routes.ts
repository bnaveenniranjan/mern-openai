import { Router } from "express";
import { getAllUsers, UserSignup, UserLogin } from "../controllers/user-controllers.js";
import { validate, signupValidator, loginValidator } from "../utils/validators.js";

const userRouter = Router();

userRouter.get("/",getAllUsers);
userRouter.post("/signup",validate(signupValidator),UserSignup);  
userRouter.post("/login",validate(loginValidator),UserLogin);


export default userRouter;
                                                      