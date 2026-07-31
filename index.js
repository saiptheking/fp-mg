// Boilerplate code:
const express = require('express');
const app = express();
const { resolve } = require('path');
const port = 3000;
// Middleware:
app.use(express.static("pages"));
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 
// Routes:

// Route for your first item
app.get('/pizza', (req, res) => {
  res.send('You ordered pizza! We hope you love it! ☺☺☺');
});

// Route for your second item
app.get('/macandcheese', (req, res) => {
  res.send('You ordered mac and cheese! Enjoy! ☺☺☺');
});

// Route for your third item
app.get('/burger', (req, res) => {
  res.send('You ordered a burger! Hope it hits the spot! ☺☺☺');
});

// Port Config:
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});