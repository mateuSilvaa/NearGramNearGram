const http = require('http');
const app = require('./app');
const socketInit = require('./sockets');

const server = http.createServer(app);
socketInit(server);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
