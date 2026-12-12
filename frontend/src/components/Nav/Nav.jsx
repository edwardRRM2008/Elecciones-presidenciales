import logo from '../../assets/img/onpe.png';
import { useIdioma } from '../../context/useIdioma.js';
import { BtnIdioma } from '../BtnIdioma/BtnIdioma.jsx';
import './Nav.css';

export const Nav = () => {
  const { traduccion } = useIdioma();

  return (
    <nav className='navbar-main'>
        <img src={logo} className="logo-certus" alt="ONPE"></img>
        <div className="titulo-elecciones">
            <div style={{ fontWeight: 'bold' }}>{traduccion.navTitulo}</div>
            <div style={{ fontSize: '12px' }}>{traduccion.navSubtitulo}</div>
        </div>
        <BtnIdioma />
    </nav>
  )
}
