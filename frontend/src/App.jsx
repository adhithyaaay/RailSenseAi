import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import CommandCenter from './pages/CommandCenter';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark text-white selection:bg-primary/30 relative overflow-hidden">
        {/* Extreme Animated Background Mesh */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/40 rounded-full mix-blend-screen filter blur-[120px] animate-blob"></div>
          <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-secondary/40 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-20%] left-[20%] w-[500px] h-[500px] bg-warning/30 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-[10%] right-[30%] w-[400px] h-[400px] bg-success/30 rounded-full mix-blend-screen filter blur-[120px] animate-blob"></div>
        </div>

        <div className="relative z-10">
          <Navbar />
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/command-center" element={<CommandCenter />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
