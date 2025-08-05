import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify(formData));
    navigate('/jogo');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Entrar no SENAC Click Game</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Nome completo" onChange={handleChange} required />
        <br />
        <input name="phone" placeholder="Telefone" onChange={handleChange} required />
        <br />
        <input name="email" placeholder="E-mail" onChange={handleChange} required />
        <br />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}

export default LoginPage;
