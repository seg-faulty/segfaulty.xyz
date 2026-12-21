const bcrypt = require('bcrypt');

const { getConnection } = require('../db_handler');
const sessionModel = require('../model/session');
const guestbookModel = require('../model/guestbook');

async function guestbookApprove(req, res) {
	if (res.locals.admin) {
		let messageID = parseInt(req.body["id"]);
		await guestbookModel.approveComment(messageID);
		res.redirect(req.get('referer'));
	} else { res.redirect('/login'); }
}

async function guestbookDelete(req, res) {
	if (res.locals.admin) {
		let messageID = parseInt(req.body["id"]);
		await guestbookModel.deleteComment(messageID);
		res.redirect(req.get('referer'));
	} else {
		res.redirect('/login');
	}
}

async function guestbookQueue(req, res) {
	if (res.locals.admin) {
		let pageNo = parseInt(req.query["p"]);
		if (!pageNo) { pageNo = 1; }
	
		let pageCount = await guestbookModel.getQueuePageCount();
		if (!pageCount) { pageCount = 1; }
		if (pageNo > pageCount) { pageNo = 1; }

		const queue = await guestbookModel.getQueue(pageNo);

		res.render('pages/admin', { pageNo: pageNo, pageCount: pageCount, queue: queue })
	} else {
		res.redirect('/login');
	}
}

async function login(req, res) {
	if (!req.body) {
		res.status(400).end("Request must include a body");
		return false;
	}

	const { username, password } = req.body;

	if (!(username && password)) {
		res.status(400).end("One or more required fields are missing");
		return false;
	}

	try {
		const [results, fields] = await getConnection().query("SELECT * FROM Admins WHERE Username = ?", [username]);

		if (!results || results.length == 0)  {
			res.status(401).end("Username or password incorrect");
			return false;
		}

		const hash = results[0]["Password"].toString();

		const passwordsMatch = await bcrypt.compare(password, hash);

		if (!passwordsMatch) {
			res.status(401).end("Username or password incorrect");
			return false;
		}

		const adminId = results[0]["ID"];
		const session = await sessionModel.createSession(adminId);
		
		res.cookie("session", session, { httpOnly: true });

		res.redirect("/");
	} catch (e) {
		console.error(e.stack);
		res.status(500).end("Internal Server Error");
		return false;
	}

	return true;
}

async function checkIfAdmin(req, res, next) {
	const user = await sessionModel.getUser(req.cookies["session"]);
	if (user) { res.locals.admin = true; }
	else { res.locals.admin = false; }
	next();
}

module.exports = { guestbookApprove, guestbookDelete, guestbookQueue, login, checkIfAdmin }

