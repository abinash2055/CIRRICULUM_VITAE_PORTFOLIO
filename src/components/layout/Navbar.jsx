
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  X,
  Sun,
  Moon,
  Download,
  Eye,
  ChevronDown,
  Home,
  User,
  Code,
  BriefcaseBusiness,
  FolderKanban,
  Mail,
  FileText,
  ArrowUpRight,
  Sparkles,
  GraduationCap,
  Award,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";
import navbarData from "../../data/navbar";

const iconMap = {
  Home,
  User,
  Code,
  BriefcaseBusiness,
  FolderKanban,
  Mail,
  GraduationCap,
  Award,
};

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const [isOpen, setIsOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const [downloadModal, setDownloadModal] = useState(false);
  const [selectedResume, setSelectedResume] = useState(null);
  const [downloadingFormat, setDownloadingFormat] = useState(null);

  const [downloadProgress, setDownloadProgress] = useState(0);

  const { logo, title, navLinks, resume } = navbarData;

  // Open download popup
  const openDownloadModal = (option) => {
    setSelectedResume(option);
    setDownloadModal(true);
    setResumeOpen(false);
    setIsOpen(false);
  };

  // Download Resume
  const handleResumeDownload = (format) => {
    if (!selectedResume || downloadingFormat) return;

    const file = selectedResume[format];

    if (!file?.href) return;

    // Start download
    const link = document.createElement("a");
    link.href = file.href;
    link.download = file.fileName;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Circular progress animation
    setDownloadingFormat(format);
    setDownloadProgress(0);

    let progress = 0;

    const interval = window.setInterval(() => {
      progress += 5;
      setDownloadProgress(progress);

      if (progress >= 100) {
        window.clearInterval(interval);

        window.setTimeout(() => {
          setDownloadModal(false);
          setDownloadingFormat(null);
          setSelectedResume(null);
          setDownloadProgress(0);
        }, 300);
      }
    }, 35);
  };

  // Close mobile/tablet navigation
  const closeMenu = () => {
    setIsOpen(false);
    setResumeOpen(false);
  };

  return (
    <header className="fixed top-0 z-50 w-full px-2 pt-2 sm:px-4 sm:pt-3 lg:px-4 lg:pt-4">

      {/* =================================================
          MAIN NAVBAR
      ================================================= */}

      <nav
        className="group relative isolate mx-auto flex min-h-[66px] w-full max-w-[1800px] items-center justify-between rounded-2xl border border-violet-400/70 bg-white/75 px-3 py-2 shadow-[0_0_20px_rgba(139,92,246,0.55),0_0_45px_rgba(59,130,246,0.35),0_0_75px_rgba(6,182,212,0.18)] backdrop-blur-xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.75),0_0_65px_rgba(59,130,246,0.50),0_0_100px_rgba(6,182,212,0.30)] dark:border-violet-400/60 dark:bg-slate-950/75 dark:shadow-[0_0_25px_rgba(139,92,246,0.65),0_0_50px_rgba(59,130,246,0.40),0_0_85px_rgba(6,182,212,0.22)] dark:hover:shadow-[0_0_35px_rgba(139,92,246,0.85),0_0_75px_rgba(59,130,246,0.60),0_0_110px_rgba(6,182,212,0.35)] sm:min-h-[82px] sm:rounded-3xl sm:px-5 sm:py-3 lg:min-h-[100px] lg:px-8 lg:py-5"
      >

        {/* -----------------------------------------------
            LOGO AND TITLE
        ----------------------------------------------- */}

        <a
          href="#home"
          onClick={closeMenu}
          className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 lg:flex-none"
        >
          {/* Logo */}
          {logo.showImage && (
            <div className="relative shrink-0">

              <img
                src={logo.image}
                alt={logo.alt}
                className="h-10 w-10 rounded-xl object-contain sm:h-14 sm:w-14 lg:h-20 lg:w-20 lg:rounded-2xl"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

            </div>
          )}

          {/* Name and Designation */}
          <div className="flex min-w-0 flex-col">

            <span className="max-w-full truncate whitespace-nowrap text-[12px] font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-xl lg:text-3xl">
              {title.name || logo.fallback}
            </span>

            <span className="mt-0.5 max-w-full truncate whitespace-nowrap text-[8px] font-medium leading-tight text-slate-700 dark:text-white sm:text-xs lg:text-lg">
              {title.designation} | {title.subtitle}
            </span>

          </div>
        </a>

        {/* =================================================
            DESKTOP NAVIGATION
            ORIGINAL DESKTOP DESIGN PRESERVED
        ================================================= */}

        <div className="hidden items-center gap-8 lg:flex">

          {navLinks.map((link) => {
            const Icon = iconMap[link.icon];

            return (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center gap-2 text-xl font-bold text-slate-900 transition-colors hover:text-violet-500 dark:text-slate-300 dark:hover:text-violet-400"
              >
                {/* {Icon && <Icon size={25} />} */}
                {link.name}
              </a>
            );
          })}

        </div>

        {/* =================================================
            RIGHT ACTIONS
        ================================================= */}

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:text-white dark:hover:bg-white/10 sm:h-10 sm:w-10 lg:h-auto lg:w-auto lg:p-2"
          >
            {isDark ? (
              <Sun size={19} className="lg:h-[25px] lg:w-[25px]" />
            ) : (
              <Moon size={19} className="lg:h-[25px] lg:w-[25px]" />
            )}
          </button>

          {/* =================================================
              DESKTOP RESUME DROPDOWN
              ORIGINAL FUNCTIONALITY PRESERVED
          ================================================= */}

          <div className="relative hidden lg:block">

            <button
              onClick={() => setResumeOpen(!resumeOpen)}
              className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-lg font-bold text-white shadow-lg shadow-violet-500/20 transition hover:scale-105"
            >
              {resume.label || "RESUME"}

              <ChevronDown
                size={20}
                className={`transition-transform duration-200 ${resumeOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            <AnimatePresence>
              {resumeOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-white/10 dark:bg-slate-900"
                >

                  <p className="px-3 pb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Select Resume
                  </p>

                  {resume.options.map((option) => (
                    <div
                      key={option.name}
                      className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 transition hover:bg-violet-500/10"
                    >

                      <span className="text-base font-semibold text-slate-800 dark:text-white">
                        {option.name}
                      </span>

                      <div className="flex items-center gap-2">

                        {/* View PDF */}
                        <a
                          href={option.pdf.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`View ${option.name} Resume`}
                          onClick={() => setResumeOpen(false)}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-violet-500 hover:bg-violet-500 hover:text-white dark:border-white/10 dark:text-slate-300"
                        >
                          <Eye size={19} />
                        </a>

                        {/* Download Resume */}
                        <button
                          type="button"
                          title={`Download ${option.name} Resume`}
                          onClick={() => openDownloadModal(option)}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white dark:border-white/10 dark:text-slate-300"
                        >
                          <Download size={19} />
                        </button>

                      </div>
                    </div>
                  ))}

                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* =================================================
              MOBILE / TABLET MENU BUTTON
          ================================================= */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="responsive-navigation"
            className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border transition-all duration-300 sm:h-10 sm:w-10 lg:hidden ${isOpen
              ? "border-violet-400 bg-violet-500/10 text-violet-600 dark:border-violet-400 dark:text-violet-300"
              : "border-slate-200 text-slate-700 hover:border-violet-400 hover:bg-violet-500/10 dark:border-white/10 dark:text-white dark:hover:border-violet-400"
              }`}
          >

            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  <X size={21} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu size={21} />
                </motion.span>
              )}
            </AnimatePresence>

          </button>

        </div>

      </nav>

      {/* =================================================
          NEW MOBILE / TABLET GLASSFUSION NAVIGATION
      ================================================= */}


      {/* =================================================
    MOBILE / TABLET GLASSFUSION NAVIGATION
================================================= */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="responsive-navigation"
            initial={{
              opacity: 0,
              y: -15,
              scale: 0.97,
              filter: "blur(8px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              y: -12,
              scale: 0.97,
              filter: "blur(8px)",
            }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`mx-auto mt-3 w-full overflow-hidden rounded-2xl border p-4 shadow-2xl backdrop-blur-2xl sm:ml-auto sm:mr-0 sm:max-w-[540px] sm:rounded-3xl sm:p-5 lg:hidden ${isDark
              ? "border-white/10 bg-slate-950/95 shadow-violet-900/30"
              : "border-violet-200 bg-white/95 shadow-violet-300/30"
              }`}
          >

            {/* Menu Header */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-200/70 pb-4 dark:border-white/10">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-600 dark:text-cyan-300">
                  <Sparkles size={21} />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
                    Explore Portfolio
                  </h3>

                  <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                    Navigate through my journey
                  </p>
                </div>

              </div>

              <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-[9px] font-bold tracking-widest text-violet-600 dark:text-violet-300">
                MENU
              </span>

            </div>

            {/* Navigation Links - SINGLE VERTICAL LIST */}
            <div className="flex flex-col gap-2">

              {navLinks.map((link, index) => {
                const Icon = iconMap[link.icon];

                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: index * 0.045,
                    }}
                    className={`group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border p-3 transition-all duration-300 ${isDark
                      ? "border-white/[0.07] bg-white/[0.035] hover:border-violet-400/40 hover:bg-violet-500/10"
                      : "border-slate-200/80 bg-slate-50/80 hover:border-violet-300 hover:bg-violet-50"
                      }`}
                  >

                    {/* Hover Glow */}
                    <span className="absolute inset-0 translate-x-[-110%] bg-gradient-to-r from-transparent via-violet-500/[0.06] to-transparent transition-transform duration-700 group-hover:translate-x-[110%]" />

                    {/* Icon */}
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/15 text-violet-600 transition-all duration-300 group-hover:scale-105 group-hover:from-violet-500 group-hover:to-blue-500 group-hover:text-white dark:text-cyan-300">
                      {Icon && <Icon size={19} />}
                    </span>

                    {/* Link Name */}
                    <span className="relative min-w-0 flex-1 truncate text-sm font-bold text-slate-800 transition-colors group-hover:text-violet-600 dark:text-slate-200 dark:group-hover:text-violet-300">
                      {link.name}
                    </span>

                    {/* Arrow */}
                    <ArrowUpRight
                      size={16}
                      className="relative shrink-0 text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-500"
                    />

                  </motion.a>
                );
              })}

              {/* =====================================
                    MOBILE / TABLET RESUME DROPDOWN
                ===================================== */}

              <div className={`overflow-hidden rounded-xl border ${isDark
                ? "border-white/10 bg-white/[0.035]"
                : "border-slate-200 bg-slate-50/80"
                }`}>

                {/* Resume Button */}
                <button
                  type="button"
                  onClick={() => setResumeOpen((previous) => !previous)}
                  aria-expanded={resumeOpen}
                  className="group flex w-full items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3.5 text-left text-lg font-bold text-white shadow-lg shadow-violet-500/20 transition hover:scale-[1.02]"
                >

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-600 dark:text-cyan-300">
                    <Download size={19} />
                  </span>

                  <span className="flex-1 text-sm font-bold text-slate-800 dark:text-slate-200">
                    {resume.label || "RESUME"}
                  </span>

                  <ChevronDown
                    size={19}
                    className={`text-slate-400 transition-transform duration-300 ${resumeOpen ? "rotate-180" : ""
                      }`}
                  />

                </button>

                {/* Resume Options */}
                <AnimatePresence>
                  {resumeOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >

                      <div className="mx-3 mb-3 flex flex-col gap-2 border-t border-slate-200 pt-3 dark:border-white/10">

                        {resume.options.map((option) => (
                          <div
                            key={option.name}
                            className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${isDark
                              ? "border-white/[0.07] bg-slate-900/70"
                              : "border-slate-200 bg-white"
                              }`}
                          >

                            {/* Resume Name */}
                            <div className="flex min-w-0 items-center gap-2">

                              <FileText
                                size={17}
                                className="shrink-0 text-violet-500"
                              />

                              <span className="truncate text-xs font-semibold text-slate-800 dark:text-white sm:text-sm">
                                {option.name}
                              </span>

                            </div>

                            {/* View and Download */}
                            <div className="flex shrink-0 items-center gap-2">

                              {/* View PDF */}
                              <a
                                href={option.pdf.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`View ${option.name} Resume`}
                                aria-label={`View ${option.name} Resume`}
                                onClick={() => {
                                  setIsOpen(false);
                                  setResumeOpen(false);
                                }}
                                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-violet-500 hover:bg-violet-500 hover:text-white dark:border-white/10 dark:text-slate-300"
                              >
                                <Eye size={17} />
                              </a>

                              {/* Download Resume */}
                              <button
                                type="button"
                                title={`Download ${option.name} Resume`}
                                aria-label={`Download ${option.name} Resume`}
                                onClick={() => openDownloadModal(option)}
                                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white dark:border-white/10 dark:text-slate-300"
                              >
                                <Download size={17} />
                              </button>

                            </div>

                          </div>
                        ))}

                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

            </div>

            {/* Bottom Decorative Footer */}
            <div className="mt-4 flex items-center justify-center gap-2 border-t border-slate-200/70 pt-3 dark:border-white/10">

              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />

              <p className="text-center text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Building modern experiences with code & creativity
              </p>

            </div>

          </motion.div>
        )}
      </AnimatePresence>


      {/* =================================================
          RESUME DOWNLOAD MODAL
          ORIGINAL FUNCTIONALITY PRESERVED
      ================================================= */}

      <AnimatePresence>

        {downloadModal && selectedResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 backdrop-blur-md"
            onClick={() => {
              if (!downloadingFormat) {
                setDownloadModal(false);
                setSelectedResume(null);
              }
            }}
          >

            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/20 bg-white p-7 shadow-2xl dark:bg-slate-950"
            >

              {/* Close Button */}
              {!downloadingFormat && (
                <button
                  onClick={() => {
                    setDownloadModal(false);
                    setSelectedResume(null);
                  }}
                  aria-label="Close download popup"
                  className="absolute right-5 top-5 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-white/10"
                >
                  <X size={20} />
                </button>
              )}

              {/* Format Selection */}
              {!downloadingFormat ? (
                <>

                  <div className="mb-5 flex justify-center">
                    <div className="rounded-2xl bg-violet-500/10 p-4">
                      <Download
                        size={32}
                        className="text-violet-600 dark:text-violet-400"
                      />
                    </div>
                  </div>

                  <h2 className="text-center text-2xl font-bold text-slate-900 dark:text-white">
                    Download Resume
                  </h2>

                  <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
                    Choose your preferred file format
                  </p>

                  <div className="mt-7 grid grid-cols-2 gap-4">

                    {/* PDF Option */}
                    <button
                      onClick={() => handleResumeDownload("pdf")}
                      className="group flex flex-col items-center gap-3 rounded-2xl border border-slate-200 p-6 transition hover:border-violet-500 hover:bg-violet-500/5 dark:border-white/10 dark:hover:border-violet-400"
                    >
                      <div className="rounded-xl bg-red-500/10 p-4 text-red-500 transition group-hover:scale-110">
                        <FileText size={32} />
                      </div>

                      <span className="text-lg font-bold text-slate-800 dark:text-white">
                        PDF
                      </span>

                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Portable Document
                      </span>
                    </button>

                    {/* DOCX Option */}
                    <button
                      onClick={() => handleResumeDownload("docx")}
                      className="group flex flex-col items-center gap-3 rounded-2xl border border-slate-200 p-6 transition hover:border-blue-500 hover:bg-blue-500/5 dark:border-white/10 dark:hover:border-blue-400"
                    >
                      <div className="rounded-xl bg-blue-500/10 p-4 text-blue-500 transition group-hover:scale-110">
                        <FileText size={32} />
                      </div>

                      <span className="text-lg font-bold text-slate-800 dark:text-white">
                        DOCX
                      </span>

                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Word Document
                      </span>
                    </button>

                  </div>

                  <p className="mt-6 text-center text-xs text-slate-400">
                    Resume: {selectedResume.name}
                  </p>

                </>
              ) : (

                /* Circular Download Animation */
                <div className="flex flex-col items-center justify-center py-10">

                  <div className="relative flex h-28 w-28 items-center justify-center">

                    {/* Background Circle */}
                    <svg
                      className="absolute inset-0 h-full w-full -rotate-90"
                      viewBox="0 0 100 100"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        stroke="currentColor"
                        strokeWidth="7"
                        fill="none"
                        className="text-slate-200 dark:text-slate-700"
                      />

                      {/* Progress Circle */}
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="44"
                        stroke="url(#progressGradient)"
                        strokeWidth="7"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 44}
                        strokeDashoffset={
                          2 * Math.PI * 44 * (1 - downloadProgress / 100)
                        }
                        transition={{ duration: 0.1 }}
                      />

                      <defs>
                        <linearGradient id="progressGradient">
                          <stop offset="0%" stopColor="#8b5cf6" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Percentage */}
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      {downloadProgress}%
                    </span>

                  </div>

                  <h2 className="mt-7 text-xl font-bold text-slate-900 dark:text-white">
                    Preparing Download...
                  </h2>

                  <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
                    Your {downloadingFormat.toUpperCase()} resume is being downloaded.
                  </p>

                </div>

              )}

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </header>
  );
}
