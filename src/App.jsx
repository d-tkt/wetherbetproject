import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Home from './Pages/Home';
import Betting from './Pages/Betting';
import History from './Pages/History';
import Login from './Pages/Login';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/betting" element={<Betting />} />
              <Route path="/history" element={<History />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;