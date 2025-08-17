import express, { json } from 'express';
import http from 'http';
import  {Server} from 'socket.io'; // Renamed to 'Server' to match the class export
import mysql from 'mysql2'; //
const app = express();
const server = http.createServer(app);
import db from './utils/db_Conntect.js';
import cookieParser from 'cookie-parser';
import {Register,Login} from "./Controller/User.controller.js"
import userRoute from "./Router/User.route.js"
import requestRoute from "./Router/Request.route.js"
import searchRoute from './Router/Search.route.js'
import notificationRoute from './Router/Notification.route.js'
import cors from "cors"
export const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173', // Replace with your frontend's URL
    methods: ['GET', 'POST'],
    credentials: true, // Allow credentials
  },
});

app.use(cors({
  origin: 'http://localhost:5173', // Replace with your frontend's URL
  credentials: true, // Allow cookies and credentials
}));
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true ,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())
app.use("/api/v1/user",userRoute);
app.use("/api/v1/request",requestRoute);
app.use("/api/v1/search",searchRoute);
app.use("/api/v1/notification",notificationRoute);
db.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL');
});

// Dummy request handler
// Socket.IO connection handler
// Store connected users with userId as the key
export const connectedUsers = {};

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);
  // Register user on connection and store their socket ID
  socket.on('register', (userId) => {
    connectedUsers[userId] = socket.id;
    console.log(`User registered: ${userId} with socket ID: ${socket.id}`);
    console.log(connectedUsers);
    
  });
  socket.on('miss_you',({to,from,name})=>{
    console.log(`Miss You message from ${from} to ${to}`);
      const query=`insert into notifications (username,\`from\`, \`to\`, \`type\`) values(?,?,?,?)`
      db.query(query,[name,from,to,'miss_you'],(err, results) => {
        if (err) console.log("error",err);
       else console.log("Noficcation successfull");
       
    })
    // Check if the recipient is online
    const recipientSocketId = connectedUsers[to];
  //  console.log(recipientSocketId);
   
    if (recipientSocketId) {
      // Send the "miss_you" notification to the recipient
      console.log(recipientSocketId);  
      io.to(recipientSocketId).emit("missYouNotification", {
        name,
        senderId:from,
        message: `${name} misses you!`,
      });
      console.log(`Miss You notification sent to ${to}`);
    } else {
      console.log(`User ${to} is offline. Could not send Miss You message.`);
    }
       
  })
  // socket.on("Accept",(data)=>{
  //   console.log(data);
  //   console.log(connectedUsers);
  //   console.log(connectedUsers[data]);
  //   const recipientSocketId = connectedUsers[data];
  //   console.log(recipientSocketId);
  //     socket.to(recipientSocketId).emit("acceptNotification",{
  //        AcceptedUser,
  //        message:`${AcceptedUser}Accepted request`
  //     })
  //})
  // Handle new friend request
  socket.on('newRequest', ({ senderId, receiverId,user }) => {
    console.log('New friend request from:', senderId, 'to:', receiverId);
   console.log(user);
    // Emit notification only to the receiver if they are online
    const receiverSocketId = connectedUsers[receiverId];
    if (receiverSocketId){
      io.to(receiverSocketId).emit('requestNotification', {
        senderId,
        message: 'You have a new friend request!',
        data:user
      });
      console.log('Notification sent to receiver:', receiverId);
    } 
    else {
      console.log('Receiver is offline, notification not sent');
    }
  });

  // Handle user disconnection and remove from connected users
  socket.on('disconnect', () => {
    for (let userId in connectedUsers) {
      if (connectedUsers[userId] === socket.id) {
        delete connectedUsers[userId];
        break;
      }
    }
    console.log('A user disconnected:', socket.id);
  });
});

// Monitor changes in the request table (e.g., through polling or triggers)
// const checkForNewRequests = () => {
//   db.query('SELECT * FROM requests ORDER BY id DESC LIMIT 1', (err, results) => {
//     if (err) throw err;

//     // Assuming you have logic to detect if the request table has a new change
//     if (results && results.length > 0) {
//       const latestRequest = results[0];

//       // Emit a notification to all connected clients about the new request
//       io.emit('requestNotification', latestRequest);
//     }
//   });
//};

// Poll the database every 5 seconds to check for changes
//setInterval(checkForNewRequests, 5000);
export default server;
// Start the server

