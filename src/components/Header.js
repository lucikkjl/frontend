import React from 'react';
import { useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <header style={{ padding: '1rem', background: '#004080', color: 'white', textAlign: 'right' }}>
      {user && (
        <>
          <span style={{ marginRight: '1rem' }}>Olá, {user.name}</span>
          <button onClick={handleLogout} style={{ padding: '0.5rem 1rem' }}>
            Logout
          </button>
        </>
      )}
    </header>
  );
}

export default Header;
