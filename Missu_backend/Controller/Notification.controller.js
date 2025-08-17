
import db from "../utils/db_Conntect.js";

export const getUnreadNotifications = async (req, res) => {
    const userId = req?.user?.id; // Extract authenticated user ID
    
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }
  
    const query = `SELECT * FROM notifications WHERE \`to\` = ? AND \`read\` = FALSE ORDER BY created_at DESC`;
  
    db.query(query, [userId], (err, results) => {
      if (err) {
        console.error("Error fetching unread notifications:", err);
        return res.status(500).json({ error: "Failed to fetch notifications" });
      }
  
      res.status(200).json({ unreadNotifications: results });
    });
  };

  export const ReadNotification = async (req, res) => {
    try {
      const userId = req?.user?.id; // Extract authenticated user ID
  
      if (!userId) {
        return res.status(400).json({ error: "User ID is required" });
      }
  
      // Corrected SQL query without the 'table' keyword
      const sql = `UPDATE notifications SET \`read\` = TRUE WHERE \`to\` = ? AND \`read\` = FALSE`;
  
      // Execute the query
      const results =  db.query(sql, [userId]);
  
      res.status(200).json({ message: "Notifications marked as read", updatedCount: results.affectedRows });
    } catch (err) {
      console.error("Error updating notifications:", err);
      res.status(500).json({ error: "Failed to update notifications" });
    }
  };