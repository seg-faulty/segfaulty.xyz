# My Website/Eepsite

This is my site, accessible on the clearnet at <https://segfaulty.xyz> and [I2P (Invisible Internet Protocol)](https://i2p.net/en/) at <http://chas.i2p>. It is written in NodeJS.

Despite being written in JavaScript, the site does not run any client-side JavaScript. It should work just the same with extensions like NoScript, or with JavaScript disabled globally in the browser.

## Installation

You will need a MySQL or MariaDB server running on your system to run this project. Create a new database and edit the `.env` file in the root folder of the project to include the correct information.

Install the required dependencies:

```
cd segfaulty.xyz
npm install
```

Once dependencies are installed, start the server by running `npm start`. If you want to run the server on a port other than 80, prepend `PORT=<port>` to the previous command, replacing `<port>` with your desired port number.

The site can be accessed at `<your local ip>:<port>` in your browser. Initially, if no admin account exists you will have to make one.

## Features

### WORKING:
- Website loading
- Dynamic header/footer (show "website" when connected via clearnet, "eepsite" when via I2P)
- Admin account registration and login
- Basic admin dashboard, approving/deleting guestbook messages
- Guestbook
- Mobile site

### PLANNED:
- Tor version
- Visually appealing and structured admin dashboard
- Blog on homepage
- RSS feed for blog
- Ability for admin to make, edit, and delete blog posts; and approve/deny comments made on them
- Show I2P/Tor links instead of clearnet for my Gitea instance, when connected via those networks
- Projects page

## Changelog

### Thursday 24th December 2026

- Add indicator for whether a guestbook message was sent via clearnet, I2P, or Tor
- Inform the user after submitting to guestbook that their message will show after admin approval

### Monday 21st December 2026

- Implemented Guestbook
- Implemented admin account creation/login
- Stripped the Nerd Font to only contain icons used by the site, reducing loading time on slow connections
- Added mobile-responsive design

## AI Disclaimer

**No generative AI was used in the planning, design, or development of this project.** That being said, it is almost certain some of the NodeJS libraries used in this project have been contributed to by AI at some point. Rewriting everything from scratch would take a lot of time and using versions from before the AI era would come with security risks.

