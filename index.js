let express = require('express');
let app = express();

//serve a public folder
app.use(express.static('public'));

//set up HTTP server
let http = require('http');
let server = http.createServer(app);

//start the server
let port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server is listening on localhost:${port}`);
});

/* ------------------------------- Socket code ------------------------------ */

const { Server } = require('socket.io');
const io = new Server(server);


//establish server-side socket connection
io.on('connection', (socket) => {
  console.log(`Socket connected with id: ${socket.id}`);

  //listen for data from the client
  socket.on('word', (data) => {
    //(event name, call back function)
    console.log("Received a 'word' event");
    console.log(data);

    // Emit data back to ALL clients (including sender)
    io.emit('word-back', data);
  });

  socket.on('disconnect', () => {
    console.log(`A client disconnected ${socket.id}`);
  });
});
