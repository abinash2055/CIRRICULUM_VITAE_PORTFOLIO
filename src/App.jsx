import { useState, useCallback } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ThemeProvider } from "./context/ThemeContext";


import ToolsMarquee from "./components/pageDivision/ToolsMarquee";
import AboutSkillsDivider from "./components/pageDivision/aboutSkill/AboutSkillsDivider"
import ExperienceEducationDivider from "./components/pageDivision/experienceEducation/ExperienceEducationDivider";
import EducationCertificateDivider from "./components/pageDivision/educationCertificate/EducationCertificateDivider";
import CertificationContactDivider from "./components/pageDivision/certificateContact/CertificationContactDivider";
import ProjectExperienceDivider from "./components/pageDivision/projectExperience/ProjectExperienceDivider";


// Custom Whole Page Cursor, loading and Scrolling 
import CustomCursor from "./components/layout/CustomCursor";
import LoadingScreen from "./components/layout/LoadingScreen";
import ScrollNavigation from "./components/layout/ScrollNavigation";


// Toastify 
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, Bounce } from "react-toastify";


// Section Pages
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/hero/Hero";
import AboutMe from "./components/sections/about/AboutMe";
import Skills from "./components/sections/skills/Skills";
import Projects from "./components/sections/projects/Projects";
import Experience from "./components/sections/experience/Experience";
import Education from "./components/sections/education/Education";
import Certification from "./components/sections/certifications/Certifications";
import Contact from "./components/sections/contact/Contact";
import Footer from "./components/layout/Footer";

// Legal Pages
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import Disclaimer from "./pages/Disclaimer";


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

        <CustomCursor />

        <Navbar />
        <ScrollNavigation />

        <main>
          <Hero />
          <AboutMe />
          <AboutSkillsDivider />
          <Skills />
          <ToolsMarquee />
          <Projects />
          <ProjectExperienceDivider />
          <Experience />
          <ExperienceEducationDivider />
          <Education />
          <EducationCertificateDivider />
          <Certification />
          <CertificationContactDivider />
          <Contact />
        </main>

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

        <CustomCursor />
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


