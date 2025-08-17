import jwt from "jsonwebtoken";
import db from '../utils/db_Conntect.js'; // Adjust the path to your database connection module
// import { ApiError } from "../utils/ApiError.js"; // Adjust the path as necessary
import "dotenv/config.js"

// Middleware to verify JWT
export const verifyJWT = (req, _, next) => {
    try {
        console.log(req.cookies);
        console.log();
        
        
        // Get token from cookies or Authorization header
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

        // Check if token is present
        console.log(token);
        
        if (!token) {
            throw new Error(401, "Unauthorized request");
        }
        // Verify the token
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
       console.log(decodedToken);
       
        // Find the user by ID from the decoded token
        const userId = decodedToken?.id;
  console.log(userId);
  
        // Use a callback to handle the database query
        db.query('SELECT id, username, email FROM users WHERE id = ?', [userId], (err, results) => {
            if (err) {
                return next(new Error(500, err.message)); // Pass error to the error handler
            }
            if (results.length === 0) {
                throw new Error(401, "Invalid Access Token");
            }

            // Attach user information to the request object
            req.user = results[0]; // Assuming results[0] contains the user data

            // Proceed to the next middleware or route handler
            next();
        });
    } catch (error) {
        // Handle errors and respond with an appropriate message
       // return new Error("Invalid access token")
      //  next(new ApiError(401, error?.message || "Invalid access token"));
      next(new Error("Invalid access token"));
    }
};
