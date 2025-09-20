import { Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './Components/Home.jsx';
import './App.css';

function App() {
  return (
    <Routes>
      
      <Route path="/" element={<Navigate to="/home" replace />} />
      
      <Route path="/home" element={<Home />} />
      
      <Route path="*" element={<div>404 - Page Not Found</div>} />
    </Routes>
  );
}

export default App;