const express = require('express');


const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
	res.render('pages/index', {title: "Charlie's Website"} );
});

app.get('/about', (req, res) => {
	res.render('pages/about', {title: "Charlie's Website: About Me"} );
});

app.get('/guestbook', (req, res) => {
	res.render('pages/guestbook', {title: "Charlie's Website: Guestbook"} );
});

app.get('/guestbook/rules', (req, res) => {
	res.render('pages/guestbook-rules', {title: "Charlie's Website: Guestbook Rules"} );
});

module.exports = app;

