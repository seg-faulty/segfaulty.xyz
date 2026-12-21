const mysql = require('mysql2/promise');

require('dotenv').config();

var connection = null;

async function load() {
	connection = await mysql.createConnection({
		host: process.env.MYSQL_HOST,
		database: process.env.MYSQL_DB,
		user: process.env.MYSQL_USER,
		password: process.env.MYSQL_PASSWORD
	});

	await connection.execute(`
		CREATE TABLE IF NOT EXISTS Admins (
			ID INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
			Username VARCHAR(30) NOT NULL UNIQUE,
			Password BINARY(64) NOT NULL
		);
	`);

	await connection.execute(`
		CREATE TABLE IF NOT EXISTS Guestbook (
  			ID INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
  			DisplayName VARCHAR(100) NOT NULL,
  			Link VARCHAR(150) DEFAULT NULL,
  			Message VARCHAR(500) NOT NULL,
  			WhenPosted DATETIME NOT NULL,
  			IsApproved BOOLEAN DEFAULT FALSE,
			SentFrom ENUM('Clearnet', 'I2P', 'Tor') NOT NULL
		);
	`);

	await connection.execute(`
		CREATE TABLE IF NOT EXISTS AdminSessions (
  			SessionID VARCHAR(36) PRIMARY KEY NOT NULL UNIQUE,
  			AdminID INT NOT NULL,
  			FOREIGN KEY (AdminID)
    				REFERENCES Admins(ID)
    				ON DELETE CASCADE
		);
	`);
}

function getConnection() {
	return connection;
}

async function close() {
	if (connection) {
		await connection.end();
	}
}

module.exports = { load, getConnection, close }

