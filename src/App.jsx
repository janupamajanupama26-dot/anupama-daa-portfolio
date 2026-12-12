import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import AboutPage from './pages/AboutPage';
import SubjectOverviewPage from './pages/SubjectOverviewPage';
import TheoryIndexPage from './pages/TheoryIndexPage';
import LabIndexPage from './pages/LabIndexPage';
import TheoryTopicRoute from './pages/TheoryTopicRoute';
import LabTopicRoute from './pages/LabTopicRoute';
import { THEORY_ROUTES, LAB_ROUTES } from './data/routes';

function getPageTitle(pathname) {
  const base = 'DAA Portfolio | J Anupama';
  if (pathname === '/about-me') return `About Me · ${base}`;
  if (pathname === '/overview') return `Overview · ${base}`;
  if (pathname === '/theory') return `Theory · ${base}`;
  if (pathname === '/lab') return `Lab · ${base}`;
  const theoryMatch = THEORY_ROUTES.find((r) => r.path === pathname);
  if (theoryMatch) return `${theoryMatch.title} · Theory · ${base}`;
  const labMatch = LAB_ROUTES.find((r) => r.path === pathname);
  if (labMatch) return `${labMatch.title} · Lab · ${base}`;
  return base;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = getPageTitle(pathname);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/about-me" replace />} />
          <Route path="/about-me" element={<AboutPage />} />
          <Route path="/about" element={<Navigate to="/about-me" replace />} />
          <Route path="/overview" element={<SubjectOverviewPage />} />
          <Route path="/subject-overview" element={<Navigate to="/overview" replace />} />
          <Route path="/theory" element={<TheoryIndexPage />} />
          <Route path="/theory/:slug" element={<TheoryTopicRoute />} />
          <Route path="/lab" element={<LabIndexPage />} />
          <Route path="/lab/:slug" element={<LabTopicRoute />} />
          <Route path="*" element={<Navigate to="/about-me" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
