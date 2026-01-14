const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const contactRoutes = require('./routes/contact');

app.use(cors());
app.use(bodyParser.json());

// Ruta para formulario
app.use('/contact', contactRoutes);

module.exports = app;
