const express = require('express');
require('dotenv').config();

const database = require("./config/database");

const route = require('./routes/client/index.route');

const app = express()
const port = process.env.PORT;

database.connect();

app.use(express.static('public'));

app.set('views', './views');
app.set('view engine', 'pug');

// Route
route(app);

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})