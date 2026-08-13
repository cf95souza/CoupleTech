import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Status from './pages/Status';
import Login from './pages/Login';
import Arquitetura from './pages/Arquitetura';
import Infraestrutura from './pages/Infraestrutura';
import Seguranca from './pages/Seguranca';
import ProtectedRoute from './components/ProtectedRoute';
import AdminPortfolio from './pages/AdminPortfolio';

function App() {
  return (
    <SmoothScroll>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/status" element={<Status />} />
        <Route path="/login" element={<Login />} />
        <Route path="/arquitetura" element={<Arquitetura />} />
        <Route path="/infraestrutura" element={<Infraestrutura />} />
        <Route path="/seguranca" element={<Seguranca />} />
        <Route 
          path="/admin/portfolio" 
          element={
            <ProtectedRoute>
              <AdminPortfolio />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </SmoothScroll>
  );
}

export default App;
