// import { ApiError } from "../utils/ApiError.js"; // Adjust the path as necessary
import db from '../utils/db_Conntect.js'; // Adjust the path to your database connection module
import { connectedUsers,io } from '../app.js';
// Create a new request
export const sendRequest = async (req, res) => {
    const { receiver_id } = req.body;
    const sender_id = req.user.id; // Assuming req.user has the authenticated user's ID

    if (sender_id === receiver_id) {
        return res.status(400).json({ message: "You cannot send a request to yourself." });
    }

    // Check if a request already exists between the sender and receiver
    const checkQuery = 'SELECT * FROM requests WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)';
    db.query(checkQuery, [sender_id, receiver_id, receiver_id, sender_id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        // If a request already exists, return a message
        if (results.length > 0) {
            return res.status(400).json({ message: "Request already exists between you and this user." });
        }

        // If no existing request, insert a new one
        const query = 'INSERT INTO requests (sender_id, receiver_id, status) VALUES (?, ?, ?)';
        db.query(query, [sender_id, receiver_id, 'pending'], (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: "Request sent successfully." });
        });
    });
};


// Accept a request
export const acceptRequest = async (req, res) => {
    const { sender_id } = req.params; // Sender's ID
    const receiver_id = req.user.id; // Receiver's ID (current user)
    const query=`insert into notifications (username,\`from\`, \`to\`, \`type\`) values(?,?,?,?)`
    db.query(query,[req.user?.username,receiver_id,sender_id,'Accept'],(err, results) => {
      if (err) console.log("error",err);
     else console.log("Noficcation successfull");
     
  })
    // Update the request status to 'accepted'
    db.query(
        'UPDATE requests SET status = ? WHERE sender_id = ? AND receiver_id = ?',
        ['accepted', sender_id, receiver_id],
        (err, results) => {
            if (err) return res.status(500).json({ error: err.message });

            if (results.affectedRows === 0) {
                return res.status(404).json({ message: "Friend request not found." });
            }

            // Insert friendship into the friends table
            db.query(
                'INSERT INTO friends (user_id_1, user_id_2) VALUES (?, ?), (?, ?)',
                [sender_id, receiver_id, receiver_id, sender_id],
                (err) => {
                    if (err) return res.status(500).json({ error: err.message });

                    // Emit a notification to the sender
                    const senderSocketId = getSocketIdForUser(sender_id); // Fetch sender's socket ID
                    if (senderSocketId) {
                        io.to(senderSocketId).emit("RequestAccepted", {
                            message: `Your friend request was accepted by ${req.user.username}`,
                            acceptedBy: receiver_id,
                        });
                    }
                    // Send success response to the receiver
                    res.status(200).json({ message: "Request accepted successfully!" });
                }
            );
        }
    );
};

// Helper to get the socket ID for a user
const getSocketIdForUser = (userId) => {
    // Replace this with your logic to map user IDs to their socket IDs
    return connectedUsers[userId]; // Example: Using an in-memory map
};

// Reject a request
export const rejectRequest = async (req, res) => {
    const { request_id } = req.params; // Get request ID from request parameters

    // Update request status to 'rejected'
    db.query('UPDATE requests SET status = ? WHERE id = ?', ['rejected', request_id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.affectedRows === 0) return res.status(404).json({ message: "Request not found." });

        res.status(200).json({ message: "Request rejected." });
    });
};

// Get all requests for a user
export const getRequests = async (req, res) => {
    const userId = req.user.id; // Get user ID from the authenticated user

    const query = `
        SELECT 
            requests.sender_id As id,
            users.username AS username,
            users.email AS email
        FROM requests
        JOIN users ON requests.sender_id = users.id
        WHERE requests.receiver_id = ? AND requests.status = ?;
    `;

    db.query(query, [userId, 'pending'], (err, results) => {
        if (err) {
            console.error("Database Query Error:", err); // Log detailed error to the console
            return res.status(500).json({ 
                error: "Internal Server Error", 
                details: err.message 
            });
        }
      console.log(results);
      if(results){
       return res.status(200).json(results); // Return the results if query is successful
    }
    return res.status(200).json([]);
    
    });
};


  

