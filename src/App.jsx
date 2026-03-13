import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import PoemsPage from './pages/PoemsPage.jsx';
import BlogsPage from './pages/BlogsPage.jsx';
import ArticlesPage from './pages/ArticlesPage.jsx';
import ReviewsPage from './pages/ReviewsPage.jsx';
import TopPicksPage from './pages/TopPicksPage.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/poems" element={<PoemsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/top-picks" element={<TopPicksPage />} />
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="mb-4">Page not found</h1>
              <p className="text-muted-foreground mb-6">The page you are looking for does not exist.</p>
              <a href="/" className="text-primary hover:underline">Return to home</a>
            </div>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;