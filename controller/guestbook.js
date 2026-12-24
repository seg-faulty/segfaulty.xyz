const guestbook = require('../model/guestbook');

const bannedChars = ['<', '>'];

function checkForBannedChars(str, bannedChars) {
	for (let i = 0; i < bannedChars.length; i++) {
		const c = bannedChars[i];
		if (str.includes(c)) {
			return true;
		}
	}

	return false;
}

async function view(req, res) {
	let pageNo = parseInt(req.query['p']);
	if (!pageNo) { pageNo = 1; }

	let pageCount = await guestbook.getPublicPageCount();
	if (!pageCount) { pageCount = 1; }
	if (pageNo > pageCount) { pageNo = 1; }

	const entries = await guestbook.getPublic(pageNo);

	let submitted = parseInt(req.query['submitted']);
	
	res.render('pages/guestbook', { pageNo: pageNo, pageCount: pageCount, entries: entries, submitted: submitted });
}

async function submit(req, res) {
	const { display_name: displayName, link, message } = req.body;

	// Display name and message are required, so throw an error 400 if one of them is empty
	if (!(displayName && message)) {
		res.status(400).end("One or more required fields are missing");
		return false;
	}

	// Make sure provided values do not violate table constraints
	if (displayName.length > 100) {
		res.status(400).end("Display name cannot exceed 100 characters");
		return false;
	}

	if (link.length > 150) {
		res.status(400).end("Link cannot exceed 150 characters");
		return false;
	}

	if (message.length > 500) {
		res.status(400).end("Message cannot exceed 500 characters");
		return false;
	}
	
	try {
		// Check for and block HTML brackets in any text fields as an XSS prevention measure
		if (checkForBannedChars(displayName, bannedChars) || checkForBannedChars(link, bannedChars) || checkForBannedChars(message, bannedChars)) {
			res.status(400).end(`The following characters are not permitted in display names, links, or messages: ${bannedChars.join()}`);
			return false;
		}

		const host = req.get("host");

		let sentFrom = "Clearnet";
		if (host.endsWith(".i2p")) { sentFrom = "I2P"; }
		else if (host.endsWith(".onion")) { sentFrom = "Tor"; }
		
		await guestbook.postComment(displayName, link, message, sentFrom);
	} catch (e) {
		console.error(`ERROR OCCURED: ${e.stack}`);
		res.status(500).end("Internal Server Error: please contact me using the information on the contact page so I can investigate.");	
		return false;
	}

	res.status(200).redirect('/guestbook?submitted=1');
	
	return true;
}

module.exports = { view, submit };

