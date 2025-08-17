import express from "express"
import {Register,Login,getUser,logout} from "../Controller/User.controller.js"
import { verifyJWT } from "../Middleware/Auth.moddleware.js";
const router = express.Router();

// User registration route
router.post('/register', Register);

// User login route
router.post('/login',Login);
router.delete('/logout',verifyJWT,logout);
//router.get('/login',Logout);
router.get('/getuser',verifyJWT,getUser);
// Export the router
export default router;
