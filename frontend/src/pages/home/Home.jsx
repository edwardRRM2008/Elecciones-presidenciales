import { FormGenerico } from '../../components/FormGenerico/FormGenerico.jsx';
import { useNavigate } from 'react-router-dom';
import { useIdioma } from '../../context/useIdioma.js';
import './Home.css';

export const Home = () => {
  const navigate = useNavigate();
  const { traduccion } = useIdioma();

  async function registrarUsuario(datos) {
    if (!/^\d{8}$/.test(datos.dni)) {
      alert('El DNI debe contener exactamente 8 números.');
      return;
    }

    alert('El registro no está disponible todavía.');
  }

  function iniciarUsuario() {
    alert('El inicio de sesión no está disponible todavía.');
  }

  return (
    <>
    <main className="home-container">
      <section className="home-form-card">
        <FormGenerico
          titulo={traduccion.iniciarSesion}
          textoBoton={traduccion.ingresar}
          onSubmit={iniciarUsuario}
          campos={[
            { name: 'email', type: 'email', placeholder: traduccion.correo },
            { name: 'pass', type: 'password', placeholder: traduccion.contrasena },
          ]}
        />
      </section>

      <section className="home-form-card">
        <FormGenerico
          titulo={traduccion.registrarCuenta}
          textoBoton={traduccion.registrarseVotar}
          onSubmit={registrarUsuario}
          campos={[
            { name: 'email', type: 'email', placeholder: traduccion.correo },
            { name: 'pass', type: 'password', placeholder: traduccion.contrasena },
            { name: 'nombre', placeholder: traduccion.nombres },
            {
              name: 'dni',
              type: 'text',
              inputMode: 'numeric',
              placeholder: traduccion.dni
            },
          ]}
        />
      </section>
    </main>
     </>
  );
};