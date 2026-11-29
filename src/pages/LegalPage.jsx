
// import { motion } from "framer-motion";
// import {
//   ArrowLeft,
//   ShieldCheck,
//   Sparkles,
//   FileText,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import { useTheme } from "../context/ThemeContext";

// export default function LegalPage({ data }) {
//   const { theme } = useTheme();
//   const isDark = theme === "dark";

//   const cardClass = isDark
//     ? "border-white/10 bg-white/[0.035]"
//     : "border-violet-100 bg-white/80 shadow-sm";

//   const textClass = isDark
//     ? "text-slate-400"
//     : "text-slate-600";

//   return (
//     <main
//       className={`relative min-h-screen overflow-hidden ${
//         isDark
//           ? "bg-[#050816] text-white"
//           : "bg-[#F8FAFF] text-slate-900"
//       }`}
//     >
//       {/* Background */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-violet-500/10 blur-[120px]" />
//         <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
//       </div>

//       <div className="relative z-10 mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-24">

//         {/* Back Button */}
//         <Link
//           to="/"
//           className="mb-10 inline-flex items-center gap-2 rounded-xl border border-violet-500/20 px-4 py-2 text-sm font-semibold text-violet-500 transition hover:bg-violet-500/10"
//         >
//           <ArrowLeft size={16} />
//           Back to Portfolio
//         </Link>

//         {/* Heading */}
//         <motion.header
//           initial={{ opacity: 0, y: 25 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="mb-12"
//         >
//           <div className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-violet-500">
//             <ShieldCheck size={18} />
//             Legal Information
//           </div>

//           <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
//             {data.title}
//           </h1>

//           {data.subtitle && (
//             <p className="mt-3 font-semibold text-cyan-500">
//               {data.subtitle}
//             </p>
//           )}

//           <p className={`mt-5 max-w-3xl text-base leading-8 ${textClass}`}>
//             {data.description}
//           </p>

//           <div className="mt-6 flex flex-wrap items-center gap-4">
//             <span className="inline-flex items-center gap-2 text-xs font-semibold text-violet-500">
//               <FileText size={15} />
//               Official Portfolio Document
//             </span>

//             <span className={`text-xs ${textClass}`}>
//               Last Updated: {data.lastUpdated}
//             </span>
//           </div>
//         </motion.header>

//         {/* Introduction */}
//         <section className={`mb-7 rounded-2xl border p-6 sm:p-8 ${cardClass}`}>
//           <h2 className="mb-4 flex items-center gap-3 text-lg font-bold">
//             <Sparkles size={18} className="text-violet-500" />
//             Introduction
//           </h2>

//           <p className={`text-sm leading-8 ${textClass}`}>
//             {data.introduction}
//           </p>
//         </section>

//         {/* Legal Sections */}
//         <div className="space-y-6">
//           {data.sections.map((section, index) => (
//             <motion.section
//               key={section.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{
//                 duration: 0.4,
//                 delay: Math.min(index * 0.04, 0.4),
//               }}
//               className={`rounded-2xl border p-6 sm:p-8 ${cardClass}`}
//             >
//               <div className="mb-5 flex items-start gap-3">
//                 <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-sm font-bold text-violet-500">
//                   {String(section.id).padStart(2, "0")}
//                 </span>

//                 <h2 className="pt-1 text-lg font-bold sm:text-xl">
//                   {section.heading}
//                 </h2>
//               </div>

//               {section.content && (
//                 <p className={`text-sm leading-8 ${textClass}`}>
//                   {section.content}
//                 </p>
//               )}

//               {/* Subsections */}
//               {section.subsections?.map((subsection, subIndex) => (
//                 <div key={subIndex} className="mt-6">
//                   <h3 className="mb-3 text-sm font-bold text-violet-500">
//                     {subsection.title}
//                   </h3>

//                   {Array.isArray(subsection.content) ? (
//                     <ul className={`space-y-3 text-sm leading-7 ${textClass}`}>
//                       {subsection.content.map((item, itemIndex) => (
//                         <li key={itemIndex} className="flex gap-3">
//                           <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
//                           {item}
//                         </li>
//                       ))}
//                     </ul>
//                   ) : (
//                     <p className={`text-sm leading-8 ${textClass}`}>
//                       {subsection.content}
//                     </p>
//                   )}
//                 </div>
//               ))}

//               {/* Bullet Points */}
//               {section.bullets && (
//                 <ul className={`mt-5 space-y-3 text-sm leading-7 ${textClass}`}>
//                   {section.bullets.map((item, itemIndex) => (
//                     <li key={itemIndex} className="flex gap-3">
//                       <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
//                       <span>{item}</span>
//                     </li>
//                   ))}
//                 </ul>
//               )}

//               {/* Note */}
//               {section.note && (
//                 <p className={`mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4 text-xs leading-7 ${textClass}`}>
//                   {section.note}
//                 </p>
//               )}
//             </motion.section>
//           ))}
//         </div>

//         {/* Closing */}
//         {data.closing && (
//           <div className={`mt-8 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6 text-center text-sm leading-7 ${textClass}`}>
//             {data.closing}
//           </div>
//         )}

//         {/* Bottom */}
//         <div className={`mt-12 border-t pt-7 text-center text-xs ${
//           isDark
//             ? "border-white/10 text-slate-500"
//             : "border-violet-100 text-slate-500"
//         }`}>
//           © {new Date().getFullYear()} Abinash Nath Pandey. All rights reserved.
//         </div>
//       </div>
//     </main>
//   );
// }



import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUp,
  ShieldCheck,
  Sparkles,
  FileText,
  CalendarDays,
  Clock3,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Fingerprint,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function LegalPage({ data }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [activeSection, setActiveSection] = useState(
    data.sections?.[0]?.id ?? null
  );

  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Theme styles
  const pageBg = isDark
    ? "bg-[#050816] text-white"
    : "bg-[#F8FAFF] text-slate-900";

  const mutedText = isDark
    ? "text-slate-400"
    : "text-slate-600";

  const cardStyle = isDark
    ? "border-white/[0.09] bg-white/[0.035] shadow-[0_10px_50px_rgba(0,0,0,0.15)]"
    : "border-violet-100 bg-white/75 shadow-[0_10px_45px_rgba(109,40,217,0.055)]";

  const sectionId = (id) => `legal-section-${id}`;

  // Reading progress and active section
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        documentHeight > 0
          ? (scrollTop / documentHeight) * 100
          : 0;

      setProgress(Math.min(100, Math.max(0, percentage)));

      let currentSection = data.sections?.[0]?.id ?? null;

      data.sections?.forEach((section) => {
        const element = document.getElementById(
          sectionId(section.id)
        );

        if (element && element.getBoundingClientRect().top <= 180) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [data.sections]);

  // Scroll to a section
  const handleSectionClick = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);

    document.getElementById(sectionId(id))?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main
      className={`relative min-h-screen overflow-hidden transition-colors duration-500 ${pageBg}`}
    >
      {/* Reading Progress */}
      <div className="fixed left-0 top-0 z-[100] h-1 w-full bg-transparent">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-500 via-cyan-400 to-blue-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute -left-48 top-20 h-[450px] w-[450px] rounded-full blur-[150px] ${isDark ? "bg-violet-600/15" : "bg-violet-400/15"
            }`}
        />

        <div
          className={`absolute -right-48 top-[600px] h-[450px] w-[450px] rounded-full blur-[150px] ${isDark ? "bg-cyan-500/10" : "bg-cyan-400/15"
            }`}
        />

        <div
          className={`absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full blur-[150px] ${isDark ? "bg-blue-600/10" : "bg-blue-400/10"
            }`}
        />

        {/* Background Grid */}
        <div
          className={`absolute inset-0 opacity-[0.035] ${isDark
              ? "bg-[linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)]"
              : "bg-[linear-gradient(rgba(109,40,217,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(109,40,217,0.4)_1px,transparent_1px)]"
            } bg-[size:55px_55px]`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:px-10 lg:pt-16">

        {/* Back Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/"
            className={`group inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${isDark
                ? "border-white/10 bg-white/[0.04] text-slate-300 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white"
                : "border-violet-200 bg-white/70 text-violet-700 hover:border-violet-400 hover:bg-violet-50"
              }`}
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Portfolio
          </Link>
        </motion.div>

        {/* Hero Section */}
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative mb-12 mt-12 overflow-hidden rounded-[30px] border border-violet-500/20 p-7 shadow-2xl shadow-violet-500/[0.06] sm:p-10 lg:p-14"
          style={{
            background: isDark
              ? "linear-gradient(135deg, rgba(109,40,217,0.14), rgba(8,145,178,0.08), rgba(255,255,255,0.025))"
              : "linear-gradient(135deg, rgba(237,233,254,0.95), rgba(207,250,254,0.55), rgba(255,255,255,0.9))",
          }}
        >
          {/* Hero Decoration */}
          <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-violet-500/10" />
          <div className="pointer-events-none absolute -right-2 -top-14 h-52 w-52 rounded-full border border-cyan-500/10" />

          <div className="relative z-10 max-w-4xl">

            {/* Eyebrow */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
              <ShieldCheck size={15} />
              Legal Documentation
              <Sparkles size={14} className="text-cyan-500" />
            </div>

            {/* Document Icon */}
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/20 to-cyan-500/10 shadow-lg shadow-violet-500/10">
              <FileText
                size={30}
                className="text-violet-500"
              />
            </div>

            {/* Title */}
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              {data.title}
            </h1>

            {data.subtitle && (
              <p className="mt-4 bg-gradient-to-r from-violet-500 via-cyan-500 to-blue-500 bg-clip-text text-lg font-bold text-transparent sm:text-xl">
                {data.subtitle}
              </p>
            )}

            <p className={`mt-6 max-w-3xl text-sm leading-8 sm:text-base ${mutedText}`}>
              {data.description}
            </p>

            {/* Document Information */}
            <div className="mt-9 flex flex-wrap gap-3">

              <div
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${cardStyle}`}
              >
                <CalendarDays size={15} className="text-violet-500" />
                <span className={mutedText}>
                  Updated: {data.lastUpdated}
                </span>
              </div>

              <div
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${cardStyle}`}
              >
                <BookOpen size={15} className="text-cyan-500" />
                <span className={mutedText}>
                  {data.sections?.length ?? 0} Sections
                </span>
              </div>

              <div
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${cardStyle}`}
              >
                <Clock3 size={15} className="text-blue-500" />
                <span className={mutedText}>
                  Reading Progress: {Math.round(progress)}%
                </span>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Introduction */}
        {data.introduction && (
          <motion.section
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`mb-10 rounded-3xl border p-6 sm:p-9 ${cardStyle}`}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                <Fingerprint size={22} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-500">
                  Start Here
                </p>
                <h2 className="mt-1 text-xl font-bold">
                  Introduction
                </h2>
              </div>
            </div>

            <p className={`text-sm leading-8 sm:text-base ${mutedText}`}>
              {data.introduction}
            </p>
          </motion.section>
        )}

        {/* Mobile Table of Contents */}
        <div className="mb-7 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left ${cardStyle}`}
          >
            <span className="flex items-center gap-3 font-bold">
              <BookOpen size={19} className="text-violet-500" />
              Table of Contents
            </span>

            <ChevronDown
              size={19}
              className={`text-violet-500 transition-transform ${mobileMenuOpen ? "rotate-180" : ""
                }`}
            />
          </button>

          {mobileMenuOpen && (
            <div className={`mt-3 rounded-2xl border p-3 ${cardStyle}`}>
              <div className="max-h-72 space-y-1 overflow-y-auto">
                {data.sections?.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleSectionClick(section.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${activeSection === section.id
                        ? "bg-violet-500/10 font-bold text-violet-500"
                        : mutedText
                      }`}
                  >
                    <span className="text-xs font-bold opacity-60">
                      {String(section.id).padStart(2, "0")}
                    </span>

                    <span className="flex-1">
                      {section.heading}
                    </span>

                    <ChevronRight size={15} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">

          {/* Desktop Table of Contents */}
          <aside className="hidden lg:block">
            <div className={`sticky top-8 rounded-3xl border p-5 ${cardStyle}`}>

              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                  <BookOpen size={19} />
                </div>

                <div>
                  <h2 className="text-sm font-bold">
                    Contents
                  </h2>
                  <p className={`mt-1 text-[11px] ${mutedText}`}>
                    Navigate the document
                  </p>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-5">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className={mutedText}>
                    Reading progress
                  </span>
                  <span className="font-bold text-violet-500">
                    {Math.round(progress)}%
                  </span>
                </div>

                <div
                  className={`h-1.5 overflow-hidden rounded-full ${isDark ? "bg-white/10" : "bg-violet-100"
                    }`}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                {data.sections?.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleSectionClick(section.id)}
                    className={`group flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left text-xs transition-all duration-300 ${activeSection === section.id
                        ? "bg-violet-500/10 font-bold text-violet-500"
                        : `${mutedText} hover:bg-violet-500/5 hover:text-violet-500`
                      }`}
                  >
                    <span
                      className={`mt-0.5 text-[10px] font-black ${activeSection === section.id
                          ? "text-violet-500"
                          : "opacity-50"
                        }`}
                    >
                      {String(section.id).padStart(2, "0")}
                    </span>

                    <span className="flex-1 leading-5">
                      {section.heading}
                    </span>

                    <ChevronRight
                      size={14}
                      className={`mt-0.5 shrink-0 transition-transform ${activeSection === section.id
                          ? "translate-x-0 text-violet-500"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                    />
                  </button>
                ))}
              </div>

              <div className="mt-6 border-t border-violet-500/10 pt-5">
                <Link
                  to="/"
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-3 text-xs font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/30"
                >
                  <ArrowLeft size={14} />
                  Back to Portfolio
                </Link>
              </div>
            </div>
          </aside>

          {/* Legal Content */}
          <div className="min-w-0 space-y-6">

            {data.sections?.map((section, index) => (
              <motion.section
                key={section.id}
                id={sectionId(section.id)}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.025, 0.15),
                }}
                className={`scroll-mt-24 overflow-hidden rounded-3xl border p-6 transition-all duration-300 sm:p-8 ${cardStyle}`}
              >
                {/* Section Header */}
                <div className="mb-6 flex items-start gap-4">

                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/10 text-sm font-black text-violet-500">
                    {String(section.id).padStart(2, "0")}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-violet-500">
                      Legal Section {String(index + 1).padStart(2, "0")}
                    </p>

                    <h2 className="text-lg font-extrabold leading-snug sm:text-xl">
                      {section.heading}
                    </h2>
                  </div>
                </div>

                {/* Main Content */}
                {section.content && (
                  <p className={`text-sm leading-8 sm:text-[15px] ${mutedText}`}>
                    {section.content}
                  </p>
                )}

                {/* Subsections */}
                {section.subsections?.map((subsection, subIndex) => (
                  <div
                    key={subIndex}
                    className="mt-7"
                  >
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-violet-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      {subsection.title}
                    </h3>

                    {Array.isArray(subsection.content) ? (
                      <ul className="space-y-3">
                        {subsection.content.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className={`flex items-start gap-3 text-sm leading-7 ${mutedText}`}
                          >
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={`text-sm leading-8 ${mutedText}`}>
                        {subsection.content}
                      </p>
                    )}
                  </div>
                ))}

                {/* Bullet Points */}
                {section.bullets?.length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {section.bullets.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className={`flex items-start gap-3 rounded-xl p-3 text-sm leading-7 ${isDark
                            ? "bg-white/[0.025]"
                            : "bg-violet-50/60"
                          } ${mutedText}`}
                      >
                        <span className="mt-2.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Note */}
                {section.note && (
                  <div className="mt-6 flex gap-3 rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.06] p-4">
                    <Sparkles
                      size={17}
                      className="mt-0.5 shrink-0 text-cyan-500"
                    />

                    <p className={`text-xs leading-7 ${mutedText}`}>
                      {section.note}
                    </p>
                  </div>
                )}

                {/* Section Footer */}
                <div className="mt-7 flex items-center justify-between border-t border-violet-500/10 pt-4">
                  <span className={`text-[10px] font-semibold uppercase tracking-widest ${mutedText}`}>
                    {data.title}
                  </span>

                  <span className="text-[10px] font-bold text-violet-500">
                    {String(index + 1).padStart(2, "0")} / {String(data.sections.length).padStart(2, "0")}
                  </span>
                </div>
              </motion.section>
            ))}

            {/* Closing Statement */}
            {data.closing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-cyan-500/[0.06] to-blue-500/10 p-7 text-center sm:p-10"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-500">
                  <ShieldCheck size={27} />
                </div>

                <h2 className="mb-4 text-xl font-black sm:text-2xl">
                  Thank You for Reading
                </h2>

                <p className={`mx-auto max-w-2xl text-sm leading-8 ${mutedText}`}>
                  {data.closing}
                </p>

                <Link
                  to="/"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-1 hover:shadow-violet-500/30"
                >
                  <ArrowLeft size={16} />
                  Return to Portfolio
                </Link>
              </motion.div>
            )}
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          className={`mt-16 border-t pt-8 text-center ${isDark
              ? "border-white/10 text-slate-500"
              : "border-violet-100 text-slate-500"
            }`}
        >
          <div className="mb-4 flex items-center justify-center gap-2">
            <ShieldCheck size={15} className="text-violet-500" />
            <span className="text-xs font-bold uppercase tracking-[0.18em]">
              Official Portfolio Document
            </span>
          </div>

          <p className="text-xs">
            © {new Date().getFullYear()} Abinash Nath Pandey. All rights reserved.
          </p>

          <p className="mt-2 text-[11px]">
            Designed with creativity, transparency, and innovation.
          </p>
        </div>
      </div>
    </main>
  );
}
