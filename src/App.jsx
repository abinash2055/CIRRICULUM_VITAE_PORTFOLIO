import { ThemeProvider } from "./context/ThemeContext";

import { useState, useCallback } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import ToolsMarquee from "./components/pageDivision/ToolsMarquee";
import AboutSkillsDivider from "./components/pageDivision/aboutSkill/AboutSkillsDivider";
import ProjectExperienceDivider from "./components/pageDivision/projectExperience/ProjectExperienceDivider";
import ExperienceEducationDivider from "./components/pageDivision/experienceEducation/ExperienceEducationDivider";
import CertificationContactDivider from "./components/pageDivision/certificateContact/CertificationContactDivider";
import EducationCertificateDivider from "./components/pageDivision/educationCertificate/EducationCertificateDivider";


// Custom Whole Page Cursor, loading and Scrolling 
import CustomCursor from "./components/layout/CustomCursor";
import LoadingScreen from "./components/layout/LoadingScreen";
import ScrollNavigation from "./components/layout/ScrollNavigation";


// Toastify 
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, Bounce } from "react-toastify";


// Section Pages
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/hero/Hero";
import Skills from "./components/sections/skills/Skills";
import AboutMe from "./components/sections/about/AboutMe";
import Contact from "./components/sections/contact/Contact";
import Projects from "./components/sections/projects/Projects";
import Education from "./components/sections/education/Education";
import Experience from "./components/sections/experience/Experience";
import Certification from "./components/sections/certifications/Certifications";


// Legal Pages
import Disclaimer from "./pages/Disclaimer";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";


// Main Portfolio
const Portfolio = () => {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      {loading && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}

      <div className="min-h-screen overflow-x-hidden bg-[#f8f9ff] text-slate-900 transition-colors duration-500 dark:bg-[#050816] dark:text-white">

        {/* Mouse Section */}
        <CustomCursor />

        {/* Navbar Section */}
        <Navbar />

        {/* Scroll Navigation */}
        <ScrollNavigation />

        <main>
          {/* Hero Section */}
          <Hero />

          {/* About Me Section */}
          <AboutMe />

          {/* Division */}
          <div className="hidden sm:block">
            <AboutSkillsDivider />
          </div>

          {/* Skills Section */}
          <Skills />

          {/* Division */}
          <ToolsMarquee />

          {/* Projects Section */}
          <Projects />

          {/* Division */}
          <div className="hidden sm:block">
            <ProjectExperienceDivider />
          </div>

          {/* Experience Section */}
          <Experience />

          {/* Division */}
          <div className="hidden sm:block">
            <ExperienceEducationDivider />
          </div>

          {/* Education Section */}
          <Education />

          {/* Division */}
          <div className="hidden sm:block">
            <EducationCertificateDivider />
          </div>

          {/* Certification Section */}
          <Certification />

          {/* Division */}
          <div className="hidden sm:block">
            <CertificationContactDivider />
          </div>

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Navbar Section */}
        <Footer />

        {/* React Toastify Notifications */}
        <ToastContainer
          position="top-right"
          autoClose={5000}
          limit={3}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
          transition={Bounce}
        />

      </div>
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>

        {/* Mouse Section Responsive */}
        <CustomCursor />

        {/* Scroll Navigation Responsive */}
        <ScrollNavigation />

        <Routes>
          {/* Main Portfolio */}
          <Route path="/" element={<Portfolio />} />

          {/* Privacy Policy */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* Terms & Conditions */}
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

          {/* Disclaimer */}
          <Route path="/disclaimer" element={<Disclaimer />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;


