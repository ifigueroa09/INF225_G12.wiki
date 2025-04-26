const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();

app.use(cors());
app.use(express.json());

const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Abc123',
  database: 'paes'
});

app.post('/api/resultados', (req, res) => {
    const { correctas, incorrectas, porcentaje_buenas, porcentaje_malas, alumno_rut } = req.body;
    conn.query('INSERT INTO resultados_ensayo (respuestas_correctas, respuestas_incorrectas, porcentaje_buenas, porcentaje_malas, alumno_rut) VALUES (?, ?, ?, ?, ?)',
    [correctas, incorrectas, porcentaje_buenas, porcentaje_malas, alumno_rut],
    (err, result) => {
      if(err) return res.status(500).send('Error al guardar');
      res.send('Resultado guardado');
    });
  });

app.get('/api/resultados-todos', (req, res) => {
    conn.query('SELECT * FROM resultados_ensayo ORDER BY fecha DESC', (err, results) => {
      if (err) {
        console.error('Error al obtener resultados:', err);
        return res.status(500).send('Error al obtener resultados');
      }
      res.json(results);
    });
});
  
  
app.listen(3001, () => {
  console.log('Servidor corriendo en puerto 3001');
});
