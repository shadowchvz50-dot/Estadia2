import React, { useState } from 'react';
import axios from 'axios';

const App = () => {
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState('alumno');
  const [NumeroTelefonico, setNumeroTelefonico] = useState('');

  // Campos específicos para maestro
  const [maestrosName, setMaestrosName] = useState('');
  const [status, setStatus] = useState('activo');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = { name, lastName, email, password, rol, NumeroTelefonico };
      if (rol === 'maestro') {
        payload.maestrosName = maestrosName || name;
        payload.status = status;
      }

      const response = await axios.post('http://localhost:8000/api/registro', payload);
      alert(response.data.message);

      setName('');
      setLastName('');
      setEmail('');
      setPassword('');
      setRol('alumno');
      setNumeroTelefonico('');
      setMaestrosName('');
      setStatus('activo');

    } catch (error) {
      if (error.response && error.response.status === 422) {
        const errores = error.response.data.errors;
        alert('Error de validación: ' + Object.values(errores).flat().join(', '));
      } else {
        alert(error.response?.data?.message || 'Error al registrar usuario');
      }
    }
  };

  return (
    <div style={{ padding: 30, maxWidth: '400px', margin: 'auto' }}>
      <h1>Registro de Usuario</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} required />
        <input placeholder="Apellido" value={lastName} onChange={e => setLastName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
        <select value={rol} onChange={e => setRol(e.target.value)}>
          <option value="alumno">Alumno</option>
          <option value="aspirante">Aspirante</option>
          <option value="maestro">Maestro</option>
          <option value="administrador">Administrador</option>
        </select>
        <input placeholder="Teléfono" value={NumeroTelefonico} onChange={e => setNumeroTelefonico(e.target.value)} required />

        {rol === 'maestro' && (
          <>
            <input placeholder="Nombre del Maestro" value={maestrosName} onChange={e => setMaestrosName(e.target.value)} />
            <select value={status} onChange={e => setStatus(e.target.value)}>
              <option value="activo">Activo</option>
              <option value="retirado">Retirado</option>
            </select>
          </>
        )}

        <button type="submit" style={{ padding: '10px', background: '#007bff', color: 'white' }}>Registrar</button>
      </form>
    </div>
  );
};

export default App;



