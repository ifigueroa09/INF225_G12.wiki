import React from 'react';

const ensayos = [
  { id: 1, nombre: 'Competencia Matemática M1' },
  { id: 2, nombre: 'Competencia Matemática M2' },
  { id: 3, nombre: 'Competencia Lectora' },
  { id: 4, nombre: 'Historia y Ciencias Sociales' },
  { id: 5, nombre: 'Ciencias Común' },
];

function Ensayos({ comenzar }) {
  return (
    <div>
      <h2>Selecciona un Ensayo</h2>
      {ensayos.map(e => (
        <div key={e.id} className="ensayo-card">
          <h3>{e.nombre}</h3>
          <button onClick={() => comenzar(e)}>Comenzar</button>
        </div>
      ))}
    </div>
  );
}

export default Ensayos;
