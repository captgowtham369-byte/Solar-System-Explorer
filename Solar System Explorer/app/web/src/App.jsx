import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import HomePage from '@/pages/HomePage.jsx';
import MercuryPage from '@/pages/MercuryPage.jsx';
import VenusPage from '@/pages/VenusPage.jsx';
import EarthPage from '@/pages/EarthPage.jsx';
import MarsPage from '@/pages/MarsPage.jsx';
import JupiterPage from '@/pages/JupiterPage.jsx';
import SaturnPage from '@/pages/SaturnPage.jsx';
import UranusPage from '@/pages/UranusPage.jsx';
import NeptunePage from '@/pages/NeptunePage.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mercury" element={<MercuryPage />} />
        <Route path="/venus" element={<VenusPage />} />
        <Route path="/earth" element={<EarthPage />} />
        <Route path="/mars" element={<MarsPage />} />
        <Route path="/jupiter" element={<JupiterPage />} />
        <Route path="/saturn" element={<SaturnPage />} />
        <Route path="/uranus" element={<UranusPage />} />
        <Route path="/neptune" element={<NeptunePage />} />
      </Routes>
    </Router>
  );
}

export default App;