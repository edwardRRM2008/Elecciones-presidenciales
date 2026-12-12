import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listaPartidos } from '../../../../backend/data/listaPartidos.js';
import { BtnNormal } from '../../components/BtnNormal/BtnNormal.jsx';
import { useIdioma } from '../../context/useIdioma.js';
import './Votacion.css';

const categorias = [
  { id: 'presidencial', titulo: 'presidente', inputsCount: 0, maxVal: 0, clase: 'f-p' },
  { id: 'senadoUnico', titulo: 'senadoUnico', inputsCount: 2, maxVal: 60, clase: 'f-su' },
  { id: 'senadoMultiple', titulo: 'senadoMultiple', inputsCount: 2, maxVal: 4, clase: 'f-sm' },
  { id: 'diputados', titulo: 'diputados', inputsCount: 1, maxVal: 30, clase: 'f-d' },
  { id: 'parlamento', titulo: 'parlamento', inputsCount: 2, maxVal: 15, clase: 'f-pa' }
];

export const Votacion = () => {
  const navigate = useNavigate();
  const [selecciones, setSelecciones] = useState({});
  const [preferenciales, setPreferenciales] = useState({});
  // hook para obtener traducciones según el idioma seleccionado
  const { traduccion } = useIdioma();

  function handleCerrarSesion() {
    navigate('/');
  }

  function seleccionarPartido(categoria, partidoId) {
    setSelecciones((actuales) => ({
      ...actuales,
      [categoria]: actuales[categoria] === partidoId ? null : partidoId
    }));
  }

  function cambiarPreferencial(categoria, partidoId, indice, valor, maxVal) {
    if (valor !== '' && (!/^\d+$/.test(valor) || Number(valor) < 1 || Number(valor) > maxVal)) {
      return;
    }

    setPreferenciales((actuales) => ({
      ...actuales,
      [`${categoria}-${partidoId}-${indice}`]: valor
    }));
  }

  function enviarProceso() {
    if (!selecciones.presidencial) {
      alert(traduccion.marcarPresidente);
      return;
    }

    alert('El registro de votos no está disponible todavía.');
  }

  function renderFila(partido, categoria) {
    const seleccionado = selecciones[categoria.id] === partido.id;
    const bloqueado = Boolean(selecciones[categoria.id]) && !seleccionado;

    return (
      <div className={`fila-partido ${categoria.clase}${bloqueado ? ' opcion-bloqueada' : ''}`} key={partido.id}>
        <div className="img-contenedor">
          <img className="logo-partido" src={partido.logo} alt={`Logo de ${partido.nombre}`} />
        </div>
        {categoria.id === 'presidencial' && (
          <div className="img-contenedor">
            <img className="candidato-partido" src={partido.candi} alt={`Candidato de ${partido.nombre}`} />
          </div>
        )}
        <div className="nombre-p">{partido.nombre}</div>
        <button
          type="button"
          className="recuadro-voto"
          onClick={() => seleccionarPartido(categoria.id, partido.id)}
          aria-label={`Seleccionar ${partido.nombre}`}
        >
          {seleccionado ? 'X' : ''}
        </button>
        {categoria.inputsCount > 0 && (
          <div className="preferenciales">
            {Array.from({ length: categoria.inputsCount }, (_, indice) => {
              const clave = `${categoria.id}-${partido.id}-${indice}`;
              return (
                <input
                  key={clave}
                  type="text"
                  className="input-num"
                  maxLength="2"
                  value={preferenciales[clave] || ''}
                  onChange={(event) => cambiarPreferencial(
                    categoria.id,
                    partido.id,
                    indice,
                    event.target.value,
                    categoria.maxVal
                  )}
                  aria-label={`Preferencial ${indice + 1} de ${partido.nombre}`}
                />
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <main className="main-container votacion-page">
      <BtnNormal texto={traduccion.cerrarSesion} onClick={handleCerrarSesion} />
      <div className="cedula-digital">
        {categorias.map((categoria) => (
          <section className="columna-voto" key={categoria.id}>
            <div className="cabecera-columna">{traduccion[categoria.titulo]}</div>
            {listaPartidos.map((partido) => renderFila(partido, categoria))}
          </section>
        ))}
      </div>

      <button className="btn-enviar" type="button" onClick={enviarProceso}>
        {traduccion.procesarVoto}
      </button>

      <button className="btn-resultados" type="button" onClick={() => navigate('/candidatos')}>
        {traduccion.resultadosEnVivo}
      </button>
    </main>
  );
};