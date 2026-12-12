import { useIdioma } from '../../context/useIdioma.js';
import './BtnIdioma.css';

export const BtnIdioma = () => {
  const { idioma, alternarIdioma, traduccion } = useIdioma();
  const idiomaDestino = idioma === 'es' ? traduccion.cambiarAQuechua : traduccion.cambiarAEspanol;

  return (
    <button
      className="btn-idioma"
      type="button"
      onClick={alternarIdioma}
      aria-label={`Cambiar idioma a ${idiomaDestino}`}
    >
      {idiomaDestino}
    </button>
  );
};