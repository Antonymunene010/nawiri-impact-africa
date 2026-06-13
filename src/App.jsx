import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Programmes from './pages/Programmes';
import Impact from './pages/Impact';
import Reports from './pages/Reports';
import Partnerships from './pages/Partnerships';
import Careers from './pages/Careers';
import Blog from './pages/Blog';
import Donate from './pages/Donate';
import Contact from './pages/Contact';
import Safeguarding from './pages/Safeguarding';

// Scroll to Top behavior on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <main className="main-content" style={{ flex: '1 0 auto' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programmes" element={<Programmes />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/partnerships" element={<Partnerships />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/safeguarding" element={<Safeguarding />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
