import { lazy, Suspense } from 'react';
import RouteScroll from './components/RouteScroll';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ThemeSwitch from './components/ThemeSwitch';
import SitemapTree from "./components/SitemapTree";
import ToptalBadge from "./components/ToptalBadge";
import ParticleNetwork from "./components/ParticleNetwork";
import Footer from "./sections/Footer";
import { useCampaignTracking } from "./hooks/useCampaignTracking";
import './App.css';
import './sections/Posts.css';
import './components/Gallery.css';
import './components/LightboxModal.css';
import './components/Collage.css';
import './components/Grid.css';
import './components/Flex.css';
import './components/ToptalBadge.css';

const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const IndustryPage = lazy(() => import('./pages/IndustryPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const LocationPage = lazy(() => import('./pages/LocationPage'));
const RegionalCampaignPage = lazy(() => import('./pages/RegionalCampaignPage'));
const FounderPage = lazy(() => import('./pages/FounderPage'));
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage'));
const PostPage = lazy(() => import('./pages/PostPage'));
const PostsLibraryPage = lazy(() => import('./pages/PostsLibraryPage'));

function CampaignTracker() {
  useCampaignTracking();
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <CampaignTracker />
        <ParticleNetwork />
        <ThemeSwitch />
        <SitemapTree />
        <ToptalBadge />
        <Suspense fallback={<p role="status" className="route-loading">Loading page…</p>}>
          <RouteScroll />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/founder" element={<FounderPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/posts/:slug" element={<PostPage />} />
            <Route path="/posts" element={<PostsLibraryPage />} />
            <Route path="/projects/:id" element={<ProjectPage />} />
            <Route path="/industries/:slug" element={<IndustryPage />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/locations/:slug" element={<LocationPage />} />
            <Route path="/:slug" element={<RegionalCampaignPage />} />
          </Routes>
        </Suspense>
        <Footer/>
      </div>
    </BrowserRouter>
  );
}

export default App
