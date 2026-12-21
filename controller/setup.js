const bcrypt = require('bcrypt');

const { getConnection } = require('../db_handler');

async function register(req, res) {
	// Make sure the request has a body
	if (!req.body) {
		res.status(400).end("Request must include a body");
		return false;
	}

	// Destructure username and password from request body
	const { username, password } = req.body;

	// Make sure both username and password were submitted
	if (!(username && password)) {
		res.status(400).end("One or more required fields are missing");
		return false;
	}

	// Make sure username is within table limits
	if (username.length > 30) {
		res.status(400).end("Username may not be over 30 characters long");
		return false;
	}

	try {
		const [results, fields] = await getConnection().query("SELECT ID FROM Admins WHERE Username = ?", [username]);

		if (results.length) {
			res.status(409).end("Account already registered with that username");
			return false;
		}

		const salt = await bcrypt.genSalt(10);
		const hash = (await bcrypt.hash(password, salt));

		await getConnection().execute("INSERT INTO Admins (Username, Password) VALUES (?, ?)", [username, hash]);

		res.redirect('/');
	} catch (e) {
		res.status(500).end("Internal Server Error");
		//todo: add full message
		console.error(e.stack);
		return false;
	}

	return true;
}

module.exports = { register }

