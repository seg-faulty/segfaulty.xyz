const { Router } = require('express');

const adminController = require('../controller/admin');

const router = Router();

router.use(adminController.checkIfAdmin);

router.get('/', adminController.guestbookQueue);

router.post('/login', adminController.login);

router.post('/guestbook/approve', adminController.guestbookApprove);
router.post('/guestbook/delete', adminController.guestbookDelete);

module.exports = router;

