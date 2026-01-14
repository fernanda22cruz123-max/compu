// ===============================
// IMPORTACIONES NECESARIAS
// ===============================
import express from "express";
import mysql from "mysql2";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import fs from "fs";

const app = express();
const PORT = 3000;

// Obtener __dirname (ESModules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Carpeta del frontend
const frontendPath = path.join(__dirname, "../frontend");

// ===============================
// MIDDLEWARES
// ===============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(frontendPath));

// ===============================
// CONEXIÓN A MYSQL
// ===============================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "bd_pw2"
});

db.connect((err) => {
  if (err) console.error("Error al conectar a MySQL:", err);
  else console.log("Conectado a MySQL");
});

// ===============================
// CONFIGURACIÓN DE IMÁGENES (UPLOADS)
// ===============================
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname))
});

const upload = multer({ storage });

app.use("/uploads", express.static(uploadDir));

// ===============================
// FORMULARIO CONTACTO
// ===============================
app.post("/api/contact", (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !mensaje) {
    return res.status(400).json({ error: "Todos los campos son obligatorios." });
  }

  const sql = "INSERT INTO contacto (nombre, correo, mensaje) VALUES (?, ?, ?)";
  db.query(sql, [nombre, correo, mensaje], (err) => {
    if (err) return res.status(500).json({ error: "Error al guardar mensaje." });
    res.json({ message: "Mensaje enviado." });
  });
});



// ===============================
// PRODUCTOS
// ===============================
app.post("/api/productos", upload.any(), (req, res) => {
  const { title = "", desc = "", precio = "" } = req.body;

  const titles = title.split("|");
  const descs = desc.split("|");
  const precios = precio.split("|");
  const imagenes = req.files ? req.files.map(f => "/uploads/" + f.filename) : [];

  // BORRAR TABLA
  db.query("DELETE FROM productos", (err) => {
    if (err) {
      console.error(" Error al borrar productos:", err);
      return res.status(500).json({ error: "Error al reiniciar productos." });
    }

    const sql = `
      INSERT INTO productos (titulo, descripcion, precio, imagen, orden)
      VALUES (?, ?, ?, ?, ?)
    `;

    let pendientes = titles.length;
    let algunaInsercion = false;

    titles.forEach((t, i) => {
      const tieneContenido = t.trim().length > 0;

      if (!tieneContenido) {
        pendientes--;
        return;
      }

      algunaInsercion = true;

      db.query(
        sql,
        [
          t.trim(),
          descs[i] || "",
          precios[i] || "",
          imagenes[i] || "",
          i + 1
        ],
        (err2) => {
          if (err2) console.error(" Error al insertar producto:", err2);

          pendientes--;
          if (pendientes === 0) {
            return res.json({
              message: algunaInsercion
                ? "Productos guardados correctamente"
                : "No se guardó ningún producto"
            });
          }
        }
      );
    });
  });
});

app.get("/api/productos", (req, res) => {
  db.query("SELECT * FROM productos ORDER BY orden ASC", (err, rows) => {
    if (err) {
      console.error("Error al obtener productos:", err);
      return res.status(500).json({ error: "Error al obtener productos." });
    }
    res.json(rows);
  });
});

// ===============================
// DESCUENTO
// ===============================
app.post("/api/descuento", upload.single("imagen"), (req, res) => {
  const { titulo, boton_texto } = req.body;
  const imagen = req.file ? "/uploads/" + req.file.filename : null;

  db.query("SELECT * FROM descuento LIMIT 1", (err, rows) => {
    if (err) return res.status(500).json({ error: "Error al obtener descuento" });

    if (rows.length === 0) {
      const sql = `
        INSERT INTO descuento (id, titulo, boton_texto, imagen, creado, actualizado)
        VALUES (1, ?, ?, ?, NOW(), NOW())
      `;
      db.query(sql, [titulo, boton_texto, imagen], (err2) => {
        if (err2) return res.status(500).json({ error: "Error al guardar" });
        res.json({ message: "Descuento creado correctamente" });
      });
    } else {
      const sql = `
        UPDATE descuento 
        SET titulo = ?, 
            boton_texto = ?, 
            imagen = COALESCE(?, imagen),
            actualizado = NOW()
        WHERE id = 1
      `;
      db.query(sql, [titulo, boton_texto, imagen], (err2) => {
        if (err2) return res.status(500).json({ error: "Error al actualizar" });
        res.json({ message: "Descuento actualizado correctamente" });
      });
    }
  });
});

app.get("/api/descuento", (req, res) => {
  db.query("SELECT * FROM descuento LIMIT 1", (err, rows) => {
    if (err) return res.status(500).json({ error: "Error al obtener descuento" });
    res.json(rows[0] || {});
  });
});

// ===============================
// NOVEDADES
// ===============================
app.post("/api/novedades", upload.any(), (req, res) => {
  const { titulo = "", descripcion = "" } = req.body;

  const titulos = titulo.split("|");
  const descripciones = descripcion.split("|");
  const imagenes = req.files ? req.files.map(f => "/uploads/" + f.filename) : [];

  db.query("DELETE FROM novedades", (err) => {
    if (err) {
      console.error(" Error al borrar novedades:", err);
      return res.status(500).json({ error: "Error al reiniciar novedades." });
    }

    const sql = `INSERT INTO novedades (titulo, descripcion, imagen) VALUES (?, ?, ?)`;

    let pendientes = titulos.length;

    titulos.forEach((t, i) => {
      if (!t.trim()) {
        pendientes--;
        return;
      }

      db.query(sql, [t.trim(), descripciones[i] || "", imagenes[i] || ""], (err2) => {
        if (err2) console.error(" Error al insertar novedad:", err2);

        pendientes--;
        if (pendientes === 0) {
          return res.json({ message: "Novedades guardadas correctamente" });
        }
      });
    });
  });
});

app.get("/api/novedades", (req, res) => {
  db.query("SELECT * FROM novedades ORDER BY id ASC", (err, rows) => {
    if (err) {
      console.error(" Error al obtener novedades:", err);
      return res.status(500).json({ error: "Error al obtener novedades." });
    }
    res.json(rows);
  });
});

// ===============================
// RUTA PRINCIPAL
// ===============================
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// ===============================
// INICIAR SERVIDOR
// ===============================
app.listen(PORT, () => {
  console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});
