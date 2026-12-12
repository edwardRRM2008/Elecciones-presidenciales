import { useState } from 'react';
import { useIdioma } from '../../context/useIdioma.js';
import './FormGenerico.css';

export const FormGenerico = ({ 
  titulo, 
  campos, 
  onSubmit, 
  textoBoton = 'Enviar' 
}) => {
  const { traduccion } = useIdioma();
  // Estado dinámico: arranca con un objeto vacío según los campos recibidos
  const [datos, setDatos] = useState(
    campos.reduce((acc, campo) => ({ ...acc, [campo.name]: '' }), {})
  );
  const [cargando, setCargando] = useState(false);

  function handleChange(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setCargando(true);
    try {
      await onSubmit(datos);
    } finally {
      setCargando(false);
    }
  }

  return (
    <form className="form-generico" onSubmit={handleSubmit}>
      {titulo && <h2>{titulo}</h2>}

      {campos.map((campo) => (
        <input
          key={campo.name}
          type={campo.type || 'text'}
          name={campo.name}
          placeholder={campo.placeholder}
          value={datos[campo.name]}
          onChange={handleChange}
          inputMode={campo.inputMode}
          required={campo.required ?? true}
        />
      ))}

      <button type="submit" disabled={cargando}>
        {cargando ? traduccion.procesando : textoBoton}
      </button>
    </form>
  );
};