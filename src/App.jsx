import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RadioPage from './pages/client/RadioPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container" style={{ width: '100%', height: '100vh', margin: 0, padding: 0 }}>
        <Routes>
          <Route path="/" element={<RadioPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
