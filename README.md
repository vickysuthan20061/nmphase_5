📖 Description

This project is the backend part of a contact-form system (front-end + back-end). The backend exposes an API endpoint (e.g. /send or /contact) to accept contact form submissions (name, email, message, etc.), validate the data, and forward the message (commonly via email using SMTP) to a configured recipient.

It is built using Node.js and Express, optionally uses Nodemailer (or other mail libraries) for email transport, and includes CORS support, JSON parsing, and error handling.

This backend can be paired with any front-end form (React, Angular, plain HTML + JS) to provide contact form functionality.

🌟 Features

Accepts contact form submissions via HTTP POST (JSON payload)

Basic input validation (required fields, email format)

Sends email notifications using SMTP / mail service

CORS enabled so the frontend (on another domain) can call this backend

Structured error handling and success responses

Easily configurable via environment variables or config file

Light, minimal dependencies

⚠️ Challenges & Solutions Challenge How It Was Addressed Validating email and input reliably Used regex or validation libraries to ensure email format, required fields Email sending reliability Used Nodemailer or equivalent, handling errors & retries, verifying configuration Handling CORS and security Enabled CORS with appropriate origin restrictions; sanitized inputs Managing secrets (SMTP credentials) Used environment variables / .env file rather than hardcoding credentials Error responses and edge cases Standardized JSON error format, handled missing fields, server errors 🛠 Prerequisites

Node.js (version 14+ or as per your project)

NPM / yarn

SMTP or email credentials (host, port, user, pass)

(Optional) SSL certificates if using HTTPS

🚀 How to Run / Setup

Follow these steps to get the backend running locally:

Clone the repository

git clone https://github.com/vasanth2235/IBM-FE-NodeJS-Backend-for-Contact-Form-.git cd IBM-FE-NodeJS-Backend-for-Contact-Form-

Install dependencies

npm install

Configure environment variables

Create a .env file (or use a config file) in the project root and add variables such as:

PORT=5000 SMTP_HOST=smtp.example.com SMTP_PORT=587 SMTP_USER=your_email@example.com SMTP_PASS=your_email_password EMAIL_TO=recipient@example.com

Adjust variable names according to how your code reads them.

Start the server

npm start

Or, if you have a dev script (with nodemon):

npm run dev

Test the endpoint

Send a POST request to your backend (e.g. http://localhost:5000/send or whichever route your code uses) with JSON body like:

{ "name": "John Doe", "email": "johndoe@example.com", "message": "Hello, this is a test from the contact form." }

You should receive a JSON response indicating success or failure.

Connect your frontend

On your frontend form (React, Vue, HTML+JS etc.), send the form data to this backend endpoint. Make sure CORS is allowed and correct headers (Content-Type: application/json) are set.
