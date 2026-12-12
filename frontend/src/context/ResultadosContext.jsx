import { useEffect, useState } from 'react';
import { ResultadosContext } from './resultadosContext.js';

export function ResultadosProvider({ children }) {
  const [votos, setVotos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [ultimaActualizacion, setUltimaActualizacion] = useState(null);

  useEffect(() => {
    let cancelarEscucha = () => {};

    // La escucha se activa solo cuando Firebase confirma una sesion valida.
    {/*const cancelarAuth = onAuthStateChanged(auth, (usuario) => {
      cancelarEscucha();

      if (!usuario) {
        setVotos([]);
        setCargando(false);
        setError('Debes iniciar sesión para ver los resultados.');
        return;
      }

      setCargando(true);
      setError('');
      cancelarEscucha = escucharVotos(
        (votosActualizados) => {
          setVotos(votosActualizados);
          setUltimaActualizacion(new Date());
          setCargando(false);
        },
        (errorFirebase) => {
          setError(errorFirebase.message);
          setCargando(false);
        }
      );
    }); */}

    return () => {

    };
  }, []);

  return (
    <ResultadosContext.Provider value={{ votos, cargando, error, ultimaActualizacion }}>
      {children}
    </ResultadosContext.Provider>
  );
}

