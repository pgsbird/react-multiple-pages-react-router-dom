import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Sobre from './Sobre';
import Contato from './Contato';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex flex-col items-center">
        <nav className="mt-8 mb-8 flex gap-6 bg-white/80 shadow-lg rounded-full px-8 py-3 backdrop-blur border border-blue-100">
          <Link to="/" className="text-blue-700 font-semibold hover:text-blue-900 transition-colors">Home</Link>
          <Link to="/sobre" className="text-blue-700 font-semibold hover:text-blue-900 transition-colors">Sobre</Link>
          <Link to="/contato" className="text-blue-700 font-semibold hover:text-blue-900 transition-colors">Contato</Link>
        </nav>
        <div className="w-full max-w-xl bg-white/90 rounded-xl shadow-md p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
