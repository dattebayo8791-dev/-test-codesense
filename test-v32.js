const express = require('express');
const app = express();

// Hardcoded credentials
const password = "admin123";
const api_key = "sk-1234567890abcdef";

// SQL Injection
function getUser(req, res) {
  var userId = req.query.id;
  var query = "SELECT * FROM users WHERE id = " + userId;
  db.execute(query, function(err, result) {
    if (err) throw err;
    res.json(result);
  });
}

// XSS
function renderPage(req, res) {
  var userInput = req.query.name;
  res.send('<div>' + userInput + '</div>');
}

// Eval
function calculate(req, res) {
  var result = eval(req.query.expr);
  res.json({ result });
}

// Shell injection
var exec = require('child_process').exec;
function runCommand(req, res) {
  exec(req.query.cmd, function(err, stdout) {
    res.send(stdout);
  });
}

// Weak crypto
var crypto = require('crypto');
function hashPassword(p) {
  return crypto.createHash('md5').update(p).digest('hex');
}

// Empty catch
function fetchData(url) {
  try {
    return fetch(url);
  } catch(e) {}
}

app.listen(3000);
