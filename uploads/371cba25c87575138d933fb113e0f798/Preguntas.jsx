import { useState, useEffect } from 'react';

const bancos = {
  1: [
    { pregunta: '¿Cuánto es 2+2?', correcta: '4' },
    { pregunta: '¿Cuánto es 5+5?', correcta: '10' }
  ],
  2: [
    { pregunta: '¿10x10?', correcta: '100' },
    { pregunta: '¿3+7?', correcta: '10' }
  ],
  3: [
    { pregunta: '¿Color del cielo?', correcta: 'Azul' },
    { pregunta: '¿Lugar de libros?', correcta: 'Biblioteca' }
  ],
  4: [
    { pregunta: '¿Días de la semana?', correcta: '7' },
    { pregunta: '¿Primer mes del año?', correcta: 'Enero' }
  ],
  5: [
    { pregunta: '¿Planeta azul?', correcta: 'Tierra' },
    { pregunta: '¿Necesitamos para vivir?', correcta: 'Aire' }
  ]
};

function Preguntas({ ensayo, terminar }) {
  const [preguntas, setPreguntas] = useState([]);
  const [respuestas, setRespuestas] = useState({});
  const [tiempo, setTiempo] = useState(120);
  const [intervalo, setIntervalo] = useState(null);

  useEffect(() => {
    setPreguntas(bancos[ensayo.id] || []);

    const inter = setInterval(() => {
      setTiempo(prev => {
        if (prev <= 1) {
          clearInterval(inter);
          finalizar();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    setIntervalo(inter);

    return () => clearInterval(inter);
  }, []);

  function finalizar() {
    clearInterval(intervalo);
    const correctas = preguntas.filter((p, i) => {
      return (respuestas[i] || '').toLowerCase() === p.correcta.toLowerCase();
    }).length;
    const incorrectas = preguntas.length - correctas;
    terminar({
      correctas,
      incorrectas,
      porcentaje_buenas: (correctas / preguntas.length) * 100,
      porcentaje_malas: (incorrectas / preguntas.length) * 100
    });
  }

  function responder(i, valor) {
    setRespuestas(prev => ({ ...prev, [i]: valor }));
  }

  return (
    <div>
      <h2>Preguntas del Ensayo</h2>
      <h3>Tiempo: {Math.floor(tiempo/60)}:{tiempo%60 < 10 ? '0' : ''}{tiempo%60}</h3>
      {preguntas.map((p, i) => (
        <div key={i} className="ensayo-card">
          <p><strong>Pregunta {i+1}:</strong> {p.pregunta}</p>
          <input type="text" onChange={(e) => responder(i, e.target.value)} />
        </div>
      ))}
      <button onClick={finalizar}>Finalizar Ensayo</button>
    </div>
  );
}

export default Preguntas;
