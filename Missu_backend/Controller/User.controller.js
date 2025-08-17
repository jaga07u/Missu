import db from "../utils/db_Conntect.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import 'dotenv/config'


const Register=async (req,res)=>{
    const { username, email, password, first_name, last_name } = req.body;
  console.log(req.body);
  
   // Check if user already exists
    db.query('SELECT * FROM users WHERE username = ? OR email = ?', [username, email], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length > 0) return res.status(400).json({ message: 'Username or email already exists.' });

        // Hash the password
        bcrypt.hash(password, 10, (err, hashedPassword) => {
            if (err) return res.status(500).json({ error: err.message });

            // Insert new user
            db.query('INSERT INTO users (username, email, password, first_name, last_name) VALUES (?, ?, ?, ?, ?)', 
            [username, email, hashedPassword, first_name, last_name], (err, results) => {
                if (err) return res.status(500).json({ error: err.message });

                res.status(201).json({ message: 'User registered successfully.' });
            });
        });
    });
   // res.status(201).json({ message: 'User registered successfully.' });
};

const Login=async(req,res)=>{
    const { email, password } = req.body;
   console.log(req.body);
   
    // Check if user exists
    db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(400).json({ message: 'Invalid email or password.' });

        const user = results[0];

        // Compare password
        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!isMatch) return res.status(400).json({ message: 'Invalid username or password.' });
               
            // Create JWT token
            const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
            
            res.cookie("accessToken", token, { httpOnly: true, secure: true }); // Example of setting a cookie
           
            res.status(200).json({ message: 'Login successful.', token, user: { id: user.id, username: user.username, email: user.email } });
        });
    });
  }
  const logout = async (req, res) => {
    try {
      // Clear the relevant cookies
      res.clearCookie('accessToken', {
        httpOnly: true,
        secure: true, // Use 'true' if running on HTTPS
        sameSite: 'strict',
      });
      // Send a response confirming the user is logged out
      console.log("User logout succesfully");
      
      res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
      console.error('Error during logout:', error);
      res.status(500).json({ error: 'An error occurred during logout' });
    }
  };
  
  
const getUser = async (req, res) => {
    const userId = req.user.id;

    const sql = `
        SELECT DISTINCT
            users.id, 
            users.username, 
            users.email, 
            users.profile_picture as avatar
        FROM users
        INNER JOIN friends 
            ON (friends.user_id_1 = users.id AND friends.user_id_2 = ?) 
            OR (friends.user_id_2 = users.id AND friends.user_id_1 = ?)
        WHERE users.id != ?;`;

    db.query(sql, [userId, userId, userId], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(results);
    });
};

export {Register,Login,getUser,logout}