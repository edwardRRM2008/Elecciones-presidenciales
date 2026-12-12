import { useContext } from 'react';
import { ResultadosContext } from './resultadosContext.js';

export function useResultados() {
  const contexto = useContext(ResultadosContext);

  if (!contexto) {
    throw new Error('useResultados debe usarse dentro de ResultadosProvider.');
  }

  return contexto;
}
