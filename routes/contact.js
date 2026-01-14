const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

// Conexión a MySQL
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root', // cambia si tienes contraseña de tu bace de datos
  database: 'bd_pw2' // Nombre d la bace de datos
});


connection.connect((err) => {
  if (err) {
    console.error('Error de conexión:', err);
    return;
  }
  console.log('Conectado a MySQL');
});


// Ruta POST para recibir formulario
router.post('/', (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !mensaje) {
    return res.status(400).json({ error: 'Faltan campos' });
  }

  const sql = 'INSERT INTO contacto (nombre, correo, mensaje) VALUES (?, ?, ?)';
  connection.query(sql, [nombre, correo, mensaje], (err, result) => {
    if (err) {
      console.error('Error al guardar:', err);
      return res.status(500).json({ error: 'Error en base de datos' });
    }
    res.status(200).json({ mensaje: 'Formulario guardado con éxito' });
  });
});


module.exports = router;
