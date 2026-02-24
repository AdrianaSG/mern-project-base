import { useState } from 'react'
import axios from 'axios'

function App() {
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    // 1. Regla: Formato de correo electrónico válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(usuario)) {
      return alert("El usuario debe ser un correo electrónico válido.")
    }

    // 2. Regla: Contraseña (Mayúscula, Número y Carácter de puntuación)
    const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/
    if (!passRegex.test(password)) {
      return alert("La contraseña debe tener: una Mayúscula, un Número y un carácter especial (!@#$).")
    }

    try {
      // Enviamos los datos al Backend (puerto 5000 según tu imagen)
      const response = await axios.post('http://localhost:5000/login', {
        usuario,
        password
      })
      
      // Guardamos el token que nos devuelve el backend
      setToken(response.data.token)
      alert("¡Login exitoso! Token recibido.")
    } catch (error) {
      console.error(error)
      alert("Error al conectar con el servidor. Revisa que el backend esté encendido.")
    }
  }

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial' }}>
      <h1>Login - Velvet Match</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '300px' }}>
        <input 
          type="text" 
          placeholder="Correo electrónico" 
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button type="submit" style={{ cursor: 'pointer' }}>Entrar y Generar JWT</button>
      </form>

      {token && (
        <div style={{ marginTop: '30px', padding: '10px', background: '#e3f2fd', borderRadius: '5px' }}>
          <strong>JWT Recibido del Backend:</strong>
          <p style={{ wordBreak: 'break-all', fontSize: '12px', color: '#1565c0' }}>{token}</p>
        </div>
      )}
    </div>
  )
}

export default App
