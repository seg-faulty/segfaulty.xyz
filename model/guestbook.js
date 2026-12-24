const { getConnection } = require('../db_handler');

const ENTRIES_PER_PAGE = 10;

async function postComment(displayName, link, message, sentFrom) {
        const d = new Date();
        const whenPosted = `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()} ${d.getHours()}:${d.getMinutes()}:${d.getSeconds()}`;

	await getConnection().execute("INSERT INTO Guestbook (DisplayName, Link, Message, WhenPosted, SentFrom) VALUES (?, ?, ?, ?, ?)", [displayName, link, message, whenPosted, sentFrom]);
}

async function approveComment(id) {
	await getConnection().execute("UPDATE Guestbook SET IsApproved = TRUE WHERE ID = ?", [id]);
}

async function deleteComment(id) {
	await getConnection().execute("DELETE FROM Guestbook WHERE ID = ?", [id]);
}

async function getQueue(pageNo) {
	const [results, fields] = await getConnection().query("SELECT * FROM Guestbook WHERE IsApproved = FALSE ORDER BY WhenPosted DESC LIMIT ?,?", [ENTRIES_PER_PAGE*(pageNo-1), ENTRIES_PER_PAGE]);
	return results;
}

async function getQueuePageCount() {
	const [results, fields] = await getConnection().query("SELECT COUNT(*) AS QueueLength FROM Guestbook WHERE IsApproved = FALSE");

	const queueLength = results[0]["QueueLength"];

	return Math.ceil(queueLength / 10);
}

async function getPublic(pageNo) {
	const [results, fields] = await getConnection().query("SELECT ID, DisplayName, Link, Message, unix_timestamp(WhenPosted) * 1000 as Timestamp, SentFrom FROM Guestbook WHERE IsApproved = TRUE ORDER BY WhenPosted DESC LIMIT ?,?", [ENTRIES_PER_PAGE*(pageNo-1), ENTRIES_PER_PAGE]);
	return results;
}

async function getPublicPageCount() {
	const [results, fields] = await getConnection().query("SELECT COUNT(*) AS QueueLength FROM Guestbook WHERE IsApproved = TRUE");

	const queueLength = results[0]["QueueLength"];

	return Math.ceil(queueLength / 10);

}

module.exports = { postComment, approveComment, deleteComment, getQueue, getQueuePageCount, getPublic, getPublicPageCount }

