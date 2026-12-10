import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

function App() {
  return (
    <>
    <h2 className="text-xl font-bold">Registro de aprendiz</h2>
    <div>
      <label htmlFor="nombre">Nombre</label>
      <input 
      id="nombre" 
      type="text" 
      maxLength="30"/>
      <br />
      <p style={{ color: "green" }}>Ficha 3314621</p>
        
      <button onClick={() => alert("Enviado")}>Enviar
        </button>
      </div>
      </>
  );
}