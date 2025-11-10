import express from "express"
import { postHandleUserRegister, handleEmailOtp } from "../controllers/userController.js"
import { authUser } from "../middlewares/authUser.js"

const userrouter = express.Router()

userrouter.get("/test",(req, res) =>) { res.status(200.json({ message:"you reached test route !" }) )}

userrouter.post ("/user-register", PostHandLeUserRegister )

userrouter.post("/verify-email-otp", handleEmailOtp)

userrouter.post("/reset-password-request", handleEmailOtp)

userrouter.post("/verify-password-reset-otp", handleEmailOtp)

UserRouter.post( "/login", handleLogin)

// protected route

UserRouter.get("/get-user-info/", authUser, getUserInfo)

export { UserRouter }

// middleware