import { useState } from 'react';
import { IdiomaContext } from './IdiomaContext.js';

const traducciones = {
  es: {
    navTitulo: 'ELECCIONES GENERALES 2026',
    navSubtitulo: 'PLATAFORMA DE SUFRAGIO NACIONAL',
    cambiarAQuechua: 'Quechua',
    cambiarAEspanol: 'Español',
    iniciarSesion: 'Iniciar sesión',
    ingresar: 'Ingresar',
    registrarCuenta: 'Registrar cuenta',
    registrarseVotar: 'Registrarse y votar',
    correo: 'Correo electrónico',
    contrasena: 'Contraseña',
    nombres: 'Nombres',
    dni: 'DNI (8 dígitos)',
    procesando: 'Procesando...',
    cerrarSesion: 'Cerrar sesión',
    presidente: 'PRESIDENTE Y VICEPRESIDENTE',
    senadoUnico: 'SENADO - DISTRITO ÚNICO (1-60)',
    senadoMultiple: 'SENADO - DISTRITO MÚLTIPLE (1-4)',
    diputados: 'CÁMARA DE DIPUTADOS (1-30)',
    parlamento: 'PARLAMENTO ANDINO (1 - 15)',
    marcarPresidente: "Marca una 'X' en la columna de PRESIDENTE.",
    votoRegistrado: 'VOTO REGISTRADO',
    procesarVoto: 'PROCESAR VOTO ELECTRÓNICO',
    resultadosEnVivo: 'Resultados en Vivo',
    flashElectoral: 'FLASH ELECTORAL 2026',
    resultadosProvisionales: 'Resultados Provisionales - Nivel Nacional',
    actasTiempoReal: 'ESTADO: ACTAS EN TIEMPO REAL',
    ultimaActualizacion: 'Última actualización:',
    cargandoResultados: 'Cargando resultados...',
    volverInicio: 'Volver al inicio',
    partidoPolitico: 'Partido Político',
    porcentaje: 'Porcentaje',
    votos: 'Votos',
    simulacion: 'Simulación académica'
  },
  qu: {
    navTitulo: '2026 WATUQ KAMACHIQKUNA AKLLAY',
    navSubtitulo: 'LLAQTA AKLLANAPAQ PLATAFORMA',
    cambiarAQuechua: 'Runasimiman',
    cambiarAEspanol: 'Castellanoman',
    iniciarSesion: 'Yaykuy',
    ingresar: 'Yaykuy',
    registrarCuenta: 'Cuenta kichay',
    registrarseVotar: 'Qillqakuy, akllay',
    correo: 'Correo electrónico',
    contrasena: 'Pakay suti',
    nombres: 'Sutikuna',
    dni: 'DNI (8 yupaykuna)',
    procesando: 'Ruwachkan...',
    cerrarSesion: 'Lluqsiy',
    presidente: 'UMALLIQ HINALLATAQ UMALLIQPA YANAPAKUYNIN',
    senadoUnico: 'SENADO - SAPALLA DISTRITO (1-60)',
    senadoMultiple: 'SENADO - ACHKA DISTRITO (1-4)',
    diputados: 'DIPUTADOKUNA (1-30)',
    parlamento: 'ANDINO PARLAMENTO (1 - 15)',
    marcarPresidente: "PRESIDENTE nisqapa siqinkunapi 'X' churay.",
    votoRegistrado: 'AKLLASQAYKI QILLQASQA',
    procesarVoto: 'ELECTRONICO AKLLAYTA RUWAY',
    resultadosEnVivo: 'Kawsariq rikchaykuna',
    flashElectoral: '2026 AKLLAY FLASH',
    resultadosProvisionales: 'Huk pacha rikchaykuna - Llaqta suyupi',
    actasTiempoReal: 'KAYNA: ACTAKUNA KAWSARIQ PACHA',
    ultimaActualizacion: 'Qhipa musuqchay:',
    cargandoResultados: 'Rikchaykuna cargarichkan...',
    volverInicio: 'Qallariyman kutiy',
    partidoPolitico: 'Politico partidokuna',
    porcentaje: 'Purutajey',
    votos: 'Akllaykuna',
    simulacion: 'Yachaypaq rikchay'
  }
};

export const IdiomaProvider = ({ children }) => {
  const [idioma, setIdioma] = useState('es');

  function alternarIdioma() {
    setIdioma((idiomaActual) => idiomaActual === 'es' ? 'qu' : 'es');
  }

  return (
    <IdiomaContext.Provider value={{ idioma, alternarIdioma, traduccion: traducciones[idioma] }}>
      {children}
    </IdiomaContext.Provider>
  );
};