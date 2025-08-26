import express from "express";
import { acceptConnectionRequest, discoverUsers, findUserProfile, followUser, getAllUsers, getUserConnections, getUserData, sendConnectionRequest, unFollowUser, userLogin, userUpdate } from "../controllers/userController.js";
import upload from "../config/multer.js";
import userAuth from "../middleware/userAuth.js";

const userRouter = express.Router();


userRouter.post("/login", userLogin);
userRouter.post("/update",upload.fields([{name: "profile_picture", maxCount: 1}, {name: "cover_photo", maxCount: 1}]), userAuth ,userUpdate)
userRouter.get("/data", userAuth, getUserData);
userRouter.post("/profile", userAuth, findUserProfile);
userRouter.get("/all-users",userAuth, getAllUsers);
userRouter.post("/users-searched", userAuth, discoverUsers);
userRouter.post("/follow", userAuth, followUser);
userRouter.post("/un-follow", userAuth, unFollowUser);
userRouter.post("/connect", userAuth, sendConnectionRequest);
userRouter.post("/accept", userAuth, acceptConnectionRequest);
userRouter.get("/connections", userAuth, getUserConnections);


export default userRouter;