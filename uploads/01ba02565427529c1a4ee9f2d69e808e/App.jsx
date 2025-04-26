import { useState } from 'react';
import Ensayos from './Ensayos';
import Preguntas from './Preguntas';
import Resultados from './Resultados';
import VistaProfesor from './VistaProfesor';

function App() {
  const [rol, setRol] = useState(''); // 'alumno' o 'profesor'
  const [estado, setEstado] = useState('inicio');
  const [ensayoActual, setEnsayoActual] = useState({});
  const [resultadoFinal, setResultadoFinal] = useState({});
  const [rutAlumno, setRutAlumno] = useState('');

  if (!rol) {
    return (
      <div>
        <h2>¿Quién eres?</h2>
        <button onClick={() => setRol('alumno')}>Soy Alumno</button>
        <button onClick={() => setRol('profesor')}>Soy Profesor</button>
      </div>
    );
  }

  if (rol === 'profesor') {
    return <VistaProfesor volver={() => setRol('')} />;
  }

  return (
    <div>
      {estado === 'inicio' && (
        <div>
          <h2>Ingresa tu RUT</h2>
          <input 
            type="text" 
            value={rutAlumno} 
            onChange={(e) => setRutAlumno(e.target.value)} 
            placeholder="Ej: 12.345.678-9"
          />
          {rutAlumno && (
            <Ensayos comenzar={(ensayo) => {
              setEnsayoActual(ensayo);
              setEstado('preguntas');
            }} />
          )}
        </div>
      )}

      {estado === 'preguntas' && (
        <Preguntas ensayo={ensayoActual} terminar={(resultado) => {
          setResultadoFinal(resultado);
          setEstado('resultados');
        }} />
      )}

      {estado === 'resultados' && (
        <Resultados resultado={resultadoFinal} rutAlumno={rutAlumno} volver={() => setEstado('inicio')} />
      )}
    </div>
  );
}

export default App;
