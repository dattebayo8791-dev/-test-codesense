const express = require('express');
const app = express();
var db = require('./database');
var mysql = require('mysql');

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
  document.getElementById('output').innerHTML = userInput;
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

// Mutable default args pattern
function processItems(items, results = []) {
  items.forEach(item => results.push(item * 2));
  return results;
}

// Too many parameters
function createUser(name, email, password, age, role, department, location, phone) {
  return { name, email, password, age, role, department, location, phone };
}

// Deep nesting
function processOrder(order) {
  if (order) {
    if (order.items) {
      if (order.items.length > 0) {
        if (order.payment) {
          if (order.payment.method) {
            if (order.payment.verified) {
              if (order.shipping) {
                return "processed";
              }
            }
          }
        }
      }
    }
  }
  return "failed";
}

// Weak crypto
var crypto = require('crypto');
function hashPassword(password) {
  return crypto.createHash('md5').update(password).digest('hex');
}

// Console logs everywhere
function login(user, pass) {
  console.log("Login attempt:", user, pass);
  console.log("Password is:", pass);
  
  if (user == "admin" && pass == "admin123") {
    console.log("Login successful");
    return true;
  }
  console.log("Login failed");
  return false;
}

// Magic numbers
function calculateDiscount(price) {
  if (price > 5000) {
    return price * 0.85;
  } else if (price > 2500) {
    return price * 0.90;
  } else if (price > 1500) {
    return price * 0.95;
  }
  return price;
}

// Var usage everywhere
var globalCounter = 0;
function incrementCounter() {
  var temp = globalCounter;
  var newVal = temp + 1;
  var result = newVal;
  globalCounter = result;
  return result;
}

// Shell injection
var exec = require('child_process').exec;
function runCommand(req, res) {
  var cmd = req.query.cmd;
  exec(cmd, function(err, stdout) {
    res.send(stdout);
  });
}

app.get('/user',    getUser);
app.get('/page',    renderPage);
app.get('/calc',    calculate);
app.get('/cmd',     runCommand);
app.get('/login',   (req, res) => res.json(login(req.query.u, req.query.p)));

app.listen(3000);
console.log("Server running on port 3000");
