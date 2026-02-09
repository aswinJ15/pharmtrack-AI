import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Medicine from './pages/Medicine';
import Dashboard from './pages/Dashboard';
import Emergency from './pages/Emergency';
import ChatAI from './pages/ChatAI';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/medicines" element={<Medicine />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/chat" element={<ChatAI />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;