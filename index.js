const express = require('express');
require('dotenv').config();

const database = require("./config/database");

const systemConfig = require("./config/system");

const route = require('./routes/client/index.route');
const routeAdmin = require("./routes/admin/index.route");

const app = express()
const port = process.env.PORT;

database.connect();

app.use(express.static('public'));

app.set('views', './views');
app.set('view engine', 'pug');

// App local variable 
app.locals.prefixAdmin = systemConfig.prefixAdmin;

// Route
route(app);
routeAdmin(app);

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})