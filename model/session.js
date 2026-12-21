const { v4: uuidv4 } = require('uuid');

const { getConnection } = require('../db_handler');

async function createSession(adminId) {
	const session = uuidv4();

	await getConnection().execute("INSERT INTO AdminSessions (SessionID, AdminID) VALUES(?, ?)", [session, adminId]);

	return session;
}

async function getUser(session) {
	// TODO: Change this to using JOIN clause
	const [sessionResults, sessionFields] = await getConnection().query("SELECT AdminID FROM AdminSessions WHERE SessionID = ?", [session]);

	if (!sessionResults || sessionResults.length == 0) {
		return null; // TODO: Replace with an exception
	}

	const adminId = sessionResults[0]["AdminID"];

	const [adminResults, adminFields] = await getConnection().query("SELECT Username FROM Admins WHERE ID = ?", adminId);
	
	if (!adminResults || adminResults.length == 0) {
		return null; // TODO: Replace with an exception
	}

	return {
		"id": adminId,
		"username": adminResults[0]["Username"]
	};
}

module.exports = { createSession, getUser }

