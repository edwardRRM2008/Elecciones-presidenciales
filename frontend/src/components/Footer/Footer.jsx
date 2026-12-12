import './Footer.css';
import { useIdioma } from '../../context/useIdioma.js';

export const Footer = () => {
  const { traduccion } = useIdioma();

  return (
    <footer className="footer">
      <p>© 2026 Elecciones Perú — {traduccion.simulacion}</p>
    </footer>
  )
}