import app from './src/app.js';
import './src/config/env.js';
import { createServer } from 'http';
import { Server } from 'socket.io';

const port = process.env.PORT;
const httpServer = createServer(app);
const io = new Server(httpServer);

io.on("connection", (socket) => {
  console.log("Client Connected", socket.id);

  socket.on("message", (msg) => {
    console.log(msg);
  });
})

httpServer.listen(port, () => {
  console.log("Server is running on port: " + port);
});