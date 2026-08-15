require('dotenv').config();
const express = require('express')
const taskrouter = require('./routes/tasks.routes.js')
const app = express();

app.use(express.json());
app.use('/tasks', taskrouter);

module.exports = app;