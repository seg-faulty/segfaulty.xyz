const express = require('express');
const cookieParser = require('cookie-parser');

const guestbookRouter = require('./router/guestbook');
const setupRouter = require('./router/setup');
const adminRouter = require('./router/admin');

const { checkIfAdmin } = require('./controller/admin');

const { getConnection } = require('./db_handler');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.use(cookieParser());

app.use(setupRouter);
app.use("/admin", adminRouter);
app.use("/guestbook", guestbookRouter);

app.use((req, res, next) => {
	res.locals.i2p = req.get("host").endsWith(".i2p");
	next();
});

app.use(checkIfAdmin);

app.get('/', (req, res) => {
	res.render('pages/index');
});

app.get('/about', (req, res) => {
	res.render('pages/about');
});

app.get('/guestbook/rules', (req, res) => {
	res.render('pages/guestbook-rules');
});

app.get('/contact', (req, res) => {
	res.render('pages/contact');
});

app.get('/login', (req, res) => {
	res.render('pages/login');
});

module.exports = app;

