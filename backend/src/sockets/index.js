const socketio = require('socket.io');
const jwt = require('jsonwebtoken');

module.exports = function(server) {
  const io = socketio(server, { path: '/realtime', cors: { origin: '*' } });

  io.use((socket, next) => {
    const token = socket.handshake.auth && socket.handshake.auth.token;
    if (!token) return next(new Error('auth required'));
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET || 'jwt-secret');
      socket.userId = payload.uid;
      return next();
    } catch (err) {
      return next(new Error('invalid token'));
    }
  });

  io.on('connection', (socket) => {
    console.log('user connected', socket.userId);
    socket.join(`user:${socket.userId}`);
    socket.on('message:send', (data) => {
      io.to(`user:${data.recipientId}`).emit('message:new', data);
    });
  });
};
