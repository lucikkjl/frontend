import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import GamePage from './pages/GamePage';
import DashboardPage from './pages/DashboardPage';
import ReportsPage from './pages/ReportsPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

function App() {
  const currentPath = window.location.pathname;
  const showLayout = currentPath !== '/';

  return (
    <Router>
      <div style={{ display: 'flex' }}>
        {showLayout && <Sidebar />}
        <div style={{ flex: 1 }}>
          {showLayout && <Header />}
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/jogo" element={<GamePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/relatorios" element={<ReportsPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
