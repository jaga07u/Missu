import db from '../utils/db_Conntect.js'; // Adjust the path to your database connection module

// Search users with friend status
export const searchUsers = async (req, res) => {
    const { query } = req.query; // Get the search query from URL parameters
    const currentUserId = req.user.id; // Get the current user's ID from the authenticated request
  // console.log(query);
   
    if (!query) {
        return res.status(400).json({ message: "Search query is required." });
    }

    const searchQuery = `${query}%`; // Search pattern (e.g., 'du%' for partial matches)

    // SQL Query to get matching users along with friend status
    const sql = `
    SELECT 
        users.id, 
        users.username, 
        users.email, 
        users.profile_picture as avatar,
        CASE 
            WHEN EXISTS (
                SELECT 1 FROM friends 
                WHERE (friends.user_id_1 = users.id AND friends.user_id_2 = ?) 
                OR (friends.user_id_2 = users.id AND friends.user_id_1 = ?)
            ) THEN true 
            ELSE false 
        END AS isFriend
    FROM users
    WHERE users.username LIKE ? 
    AND users.id != ?;
`;


    db.query(sql, [currentUserId, currentUserId, searchQuery, currentUserId], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json(results);
    });
};
