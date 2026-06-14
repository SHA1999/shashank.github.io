// src/App.tsx
import './index.css';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './sections/Hero';
import EngineeringJourney from './sections/EngineeringJourney';
import TechCities from './sections/TechCities';
import CloudDistrict from './sections/CloudDistrict';
import AILab from './sections/AILab';
import FeaturedProjects from './sections/FeaturedProjects';
import Skills from './sections/Skills';
import FutureDestination from './sections/FutureDestination';
import Contact from './sections/Contact';
import RoadDivider from './components/ui/RoadDivider';

function App() {
  return (
    <div className="min-h-screen bg-highway-bg dark">
      <Navbar />
      <main>
        <Hero />
        <RoadDivider label="MILE 1" color="#6366F1" />
        <EngineeringJourney />
        <RoadDivider label="MILE 2" color="#22D3EE" />
        <TechCities />
        <RoadDivider label="MILE 3" color="#F59E0B" />
        <CloudDistrict />
        <RoadDivider label="MILE 4" color="#10B981" />
        <AILab />
        <RoadDivider label="MILE 5" color="#A855F7" />
        <FeaturedProjects />
        <RoadDivider label="MILE 6" color="#6366F1" />
        <Skills />
        <RoadDivider label="MILE 7" color="#EC4899" />
        <FutureDestination />
        <RoadDivider label="DESTINATION" color="#A855F7" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
