import express from 'express';
import { sendRequest, acceptRequest, rejectRequest, getRequests } from '../Controller/Request.controller.js'; // Adjust the path as necessary
import { verifyJWT } from '../Middleware/Auth.moddleware.js'; // Assuming you have JWT verification middleware

const router = express.Router();

// Routes for handling requests
router.post('/send', verifyJWT, sendRequest);         // Send a new request
router.put('/accept/:sender_id', verifyJWT, acceptRequest); // Accept a request
router.put('/reject/:request_id', verifyJWT, rejectRequest); // Reject a request
router.get('/', verifyJWT, getRequests);               // Get all requests for the user

export default router;
