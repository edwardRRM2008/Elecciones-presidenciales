import { useNavigate } from 'react-router-dom';
import { ResultadoHeader } from '../../components/Resultados/ResultadoHeader.jsx';
import { TablaResultados } from '../../components/Resultados/TablaResultados.jsx';
import { useResultados } from '../../context/useResultados.js';
import { useIdioma } from '../../context/useIdioma.js';
import './Candidatos.css';

export const Candidatos = () => {
  const navigate = useNavigate();
  const { votos, cargando, error, ultimaActualizacion } = useResultados();
  const { traduccion } = useIdioma();

  return (
    <main className="resultados-page">
      <section className="dashboard">
        <ResultadoHeader ultimaActualizacion={ultimaActualizacion} />

        {cargando && <p className="estado-resultados">{traduccion.cargandoResultados}</p>}
        {error && <p className="estado-resultados error-resultados">{error}</p>}
        {!cargando && !error && <TablaResultados votos={votos} />}

        <button className="btn-volver" type="button" onClick={() => navigate('/')}>
          {traduccion.volverInicio}
        </button>
      </section>
    </main>
  );
};
