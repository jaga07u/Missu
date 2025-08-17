import express from 'express';
import { verifyJWT } from '../Middleware/Auth.moddleware.js'; // Assuming you have JWT verification middleware
import {searchUsers} from '../Controller/Search.controller.js'
const router = express.Router();

// Routes for handling requests
router.get('/', verifyJWT,searchUsers) ;         // Send a new request
export default router;