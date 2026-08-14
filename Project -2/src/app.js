const express = require('express');
require('dotenv').config();
const notesRoutes = require('./routes/routes.models');
const app = express();


app.use(express.json());

app.use('/notes', notesRoutes);




module.exports = app;