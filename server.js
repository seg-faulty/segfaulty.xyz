const app = require('./app');
const http = require('http');
const dbHandler = require('./db_handler');

const server = http.createServer(app);

const PORT = process.env.PORT || 8080;

dbHandler.load();

server.listen(PORT, () => {
	console.log(`Listening on port ${PORT}`);
});

