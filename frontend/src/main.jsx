import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App.jsx';
import { ResultadosProvider } from './context/ResultadosContext.jsx';
import { IdiomaProvider } from './context/IdiomaContext.jsx';

// Los proveedores envuelven toda la aplicacion para compartir estado global.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <IdiomaProvider>
      <ResultadosProvider>
        <App />
      </ResultadosProvider>
    </IdiomaProvider>
    </BrowserRouter>
  </StrictMode>,
)
