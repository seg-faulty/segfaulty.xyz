const { Router } = require('express');

const { getConnection } = require('../db_handler');

const setupController = require('../controller/setup.js');

const router = Router();

router.use(async function (req, res, next) {
	const [results, fields] = await getConnection().query("SELECT ID FROM Admins");
	(results.length) ? next("router") : next();
});

router.use(function (req, res, next) {
	if (req.url == "/register" && req.method == "POST") {
		next();
		return;
	}
	res.render('pages/setup');
	//res.status(501).end("Awaiting construction of registration page");
});


router.post("/register", setupController.register);

module.exports = router;

