import { useState, useEffect } from 'react';

function VistaProfesor({ volver }) {
  const [resultados, setResultados] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/resultados-todos')
      .then(res => res.json())
      .then(data => setResultados(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Rendimiento de Alumnos</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>RUT Alumno</th>
            <th>Correctas</th>
            <th>Incorrectas</th>
            <th>% Buenas</th>
            <th>% Malas</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {resultados.map((r, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #ccc' }}>
              <td>{r.alumno_rut}</td>
              <td>{r.respuestas_correctas}</td>
              <td>{r.respuestas_incorrectas}</td>
              <td>{r.porcentaje_buenas.toFixed(2)}%</td>
              <td>{r.porcentaje_malas.toFixed(2)}%</td>
              <td>{new Date(r.fecha).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={volver} style={{ marginTop: 20 }}>Volver</button>
    </div>
  );
}

export default VistaProfesor;
