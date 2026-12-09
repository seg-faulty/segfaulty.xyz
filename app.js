const express = require('express');

const app = express();

const {isI2P,generateFullTitle} = require('./terminology');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
	const i2p = isI2P(req);
	res.render('pages/index', {title: generateFullTitle(i2p, ""), i2p: i2p} );
});

app.get('/about', (req, res) => {
	const i2p = isI2P(req);
	res.render('pages/about', {title: generateFullTitle(i2p, "About Me"), i2p: i2p} );
});

app.get('/guestbook', (req, res) => {
	const i2p = isI2P(req);
	res.render('pages/guestbook', {title: generateFullTitle(i2p, "Guestbook"), i2p: i2p} );
});

app.get('/guestbook/rules', (req, res) => {
	const i2p = isI2P(req);
	res.render('pages/guestbook-rules', {title: generateFullTitle(i2p, "Guestbook Rules"), i2p: i2p} );
});

module.exports = app;

