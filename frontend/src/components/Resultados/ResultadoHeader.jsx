import { useIdioma } from '../../context/useIdioma.js';

export const ResultadoHeader = ({ ultimaActualizacion }) => {
  const { traduccion } = useIdioma();
  const hora = ultimaActualizacion
    ? ultimaActualizacion.toLocaleTimeString()
    : '--:--:--';

  return (
    <>
      <header className="resultados-header">
        <h1>{traduccion.flashElectoral}</h1>
        <p>{traduccion.resultadosProvisionales}</p>
      </header>
      <div className="status-bar">
        <span>{traduccion.actasTiempoReal}</span>
        <span>{traduccion.ultimaActualizacion} {hora}</span>
      </div>
    </>
  );
};
