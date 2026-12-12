import { useContext } from 'react';
import { IdiomaContext } from './IdiomaContext.js';

export const useIdioma = () => {
  const contexto = useContext(IdiomaContext);

  if (!contexto) {
    throw new Error('useIdioma debe utilizarse dentro de IdiomaProvider');
  }

  return contexto;
};