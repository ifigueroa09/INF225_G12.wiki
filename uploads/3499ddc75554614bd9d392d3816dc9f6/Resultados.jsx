import React, { useEffect } from 'react';

function Resultados({ resultado, volver }) {
  useEffect(() => {
    fetch('http://localhost:3001/api/resultados', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resultado)
    })
    .then(res => res.text())
    .then(mensaje => console.log(mensaje))
    .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Resultados</h2>
      <div className="ensayo-card">
        <p>Correctas: {resultado.correctas}</p>
        <p>Incorrectas: {resultado.incorrectas}</p>
        <p>Porcentaje Correctas: {resultado.porcentaje_buenas.toFixed(2)}%</p>
        <p>Porcentaje Incorrectas: {resultado.porcentaje_malas.toFixed(2)}%</p>
      </div>
      <button onClick={volver}>Volver a los ensayos</button>
    </div>
  );
}

export default Resultados;

