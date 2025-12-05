import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ReadingSession from './pages/ReadingSession';
import Library from './pages/Library';
import Practice from './pages/Practice';
import History from './pages/History';
import Awards from './pages/Awards';
import Progress from './pages/Progress';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/read" element={<ReadingSession />} />
        <Route path="/read/:bookId" element={<ReadingSession />} />
        <Route path="/library" element={<Library />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/history" element={<History />} />
        <Route path="/awards" element={<Awards />} />
        <Route path="/progress" element={<Progress />} />
      </Routes>
    </Router>
  );
}

export default App;
