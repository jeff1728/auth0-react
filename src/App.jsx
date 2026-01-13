import { useAuth0 } from '@auth0/auth0-react'
import LoginButton from './components/LoginButton'
import './App.css'

import Navbar from './components/Navbar' // Import added

function App() {
  const { isAuthenticated, isLoading, error } = useAuth0();

  if (isLoading) {
    return <div className='cargando'>
      Cargando...
    </div>
  }

  if (error) {
    console.log("error: " + error)
    return <div className='error'>
      Error en la autenticacion
    </div>
  }

  return (<div className='contenedor'>
    <h1>Aplicacion Autenticacion</h1>
    {isAuthenticated ? <div>
      <Navbar />
      <p>Sesion Iniciada</p>
    </div>
      : <div>
        <p>Inicia sesion para comenzar </p>
        <LoginButton></LoginButton>
      </div>
    }
  </div>
  )

}

export default App
