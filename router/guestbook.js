const { Router } = require('express');

const guestbookController = require('../controller/guestbook');
const { checkIfAdmin } = require('../controller/admin');

const router = Router();

router.use((req, res, next) => {
	res.locals.i2p = req.get("host").endsWith(".i2p");
	next();
});

router.use(checkIfAdmin);

router.get('/', guestbookController.view);

router.post('/submit', guestbookController.submit);

module.exports = router;

