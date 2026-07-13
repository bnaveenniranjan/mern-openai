import { Router } from "express";
import { getAllUsers, UserSignup } from "../controllers/user-controllers.js";
const userRouter = Router();
userRouter.get("/", getAllUsers);
userRouter.post("/signup", UserSignup);
export default userRouter;
//# sourceMappingURL=user-routes.js.map