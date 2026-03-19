// Security fixes for buggy-app.js
const express = require('express');
const app = express();

// Use environment variables instead of hardcoded secrets
const password = process.env.DB_PASSWORD;
const api_key = process.env.API_KEY;

app.listen(3000);
