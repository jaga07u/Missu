import express from 'express';
import {getUnreadNotifications,ReadNotification} from '../Controller/Notification.controller.js'
import { verifyJWT } from '../Middleware/Auth.moddleware.js'; // Assuming you have JWT verification middleware

const router = express.Router();

// Routes for handling requests
router.get('/', verifyJWT, getUnreadNotifications);         // Send a new request           // Get all requests for the user
router.put('/read', verifyJWT, ReadNotification);  
export default router;
