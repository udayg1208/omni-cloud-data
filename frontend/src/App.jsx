import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import { Cloud, Server, AlertTriangle } from 'lucide-react';
import './index.css';

function NavContent() {
  const location = useLocation();
  return (
    <nav className="nav-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Cloud size={32} color="#38bdf8" />
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.5px' }}>
          OmniCloud<span style={{ color: '#38bdf8' }}>Data</span>
        </h1>
      </div>
      <div className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Overview</Link>
        <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Console</Link>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <NavContent />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
