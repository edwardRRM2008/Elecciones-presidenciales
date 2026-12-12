import { listaPartidos } from '../../../../backend/data/listaPartidos.js';
import { useIdioma } from '../../context/useIdioma.js';

export const TablaResultados = ({ votos }) => {
  const { traduccion } = useIdioma();
  const votosPresidenciales = votos.filter(
    (voto) => Number.isInteger(voto.selecciones?.presidencial)
  );
  const totalVotos = votosPresidenciales.length;

  return (
    <table>
      <thead>
        <tr>
          <th>{traduccion.partidoPolitico}</th>
          <th>{traduccion.porcentaje}</th>
          <th>{traduccion.votos}</th>
        </tr>
      </thead>
      <tbody>
        {listaPartidos.map((partido) => {
          const cantidad = votosPresidenciales.filter(
            (voto) => voto.selecciones.presidencial === partido.id
          ).length;
          const porcentaje = totalVotos > 0
            ? ((cantidad / totalVotos) * 100).toFixed(2)
            : '0.00';

          return (
            <tr key={partido.id}>
              <td className="partido-nombre">{partido.nombre}</td>
              <td>
                <div className="progress-container">
                  <div
                    className="progress-bar"
                    style={{ width: `${porcentaje}%` }}
                  />
                </div>
                <span className="porcentaje">{porcentaje}%</span>
              </td>
              <td className="votos-count">{cantidad}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
