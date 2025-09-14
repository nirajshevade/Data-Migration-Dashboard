import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PipelineStatus from './pages/PipelineStatus';
import DataPreview from './pages/DataPreview';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pipeline-status" element={<PipelineStatus />} />
            <Route path="/data-preview" element={<DataPreview />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
