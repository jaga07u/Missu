import { io, Socket } from "socket.io-client";

const socket: Socket = io("http://localhost:3000", {
  autoConnect: false, // Prevent auto-connect; connect explicitly
});

export const connectSocket = (userId: string) => {
  if (!socket.connected) {
    // Explicitly connect the socket
    socket.connect();

    // Log socket connection status
    socket.on("connect", () => {
      console.log(`Socket connected: ${socket.id}`);
      // Emit "register" event to register the user on the server
      socket.emit("register", userId);
    });

    // Log socket disconnection
    socket.on("disconnect", () => {
      console.log("Socket disconnected");
    });

    // Handle errors
    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error.message);
    });

    // Handle custom events
    socket.on("miss_you_received", (data) => {
      console.log("Someone misses you!", data);
    });
  } else {
    console.log("Socket is already connected.");
  }
};

export const disconnectSocket = () => {
  if (socket.connected) {
    // Disconnect the socket
    socket.disconnect();
    console.log("Socket disconnected");
  }
};

export default socket;
