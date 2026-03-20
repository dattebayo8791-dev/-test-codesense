const express = require('express');
const app = express();
var db = require('./database');

// Hardcoded credentials - security issue
const password = "admin123";
const api_key = "sk-1234567890abcdef";
const secret = "supersecretkey";

// SQL Injection vulnerability
function getUser(req, res) {
  var userId = req.query.id;
  var query = "SELECT * FROM users WHERE id = " + userId;
  db.execute(query, function(err, result) {
    if (err) throw err;
    res.json(result);
  });
}

// XSS vulnerability
function renderPage(req, res) {
  var userInput = req.query.name;
  res.send('<div>' + userInput + '</div>');
}

// Eval usage - dangerous
function calculate(req, res) {
  var expression = req.query.expr;
  var result = eval(expression);
  res.json({ result });
}

// Empty catch block
function fetchData(url) {
  try {
    var data = fetch(url);
    return data;
  } catch(e) {}
}

// Weak crypto
var crypto = require('crypto');
function hashPassword(password) {
  return crypto.createHash('md5').update(password).digest('hex');
}

// Shell injection
var exec = require('child_process').exec;
function runCommand(req, res) {
  var cmd = req.query.cmd;
  exec(cmd, function(err, stdout) {
    res.send(stdout);
  });
}

app.listen(3000);
