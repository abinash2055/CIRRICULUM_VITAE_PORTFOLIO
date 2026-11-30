
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Heart,
  Sparkles,
  Code2,
  Globe,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import { useTheme } from "../../context/ThemeContext";
import footerData from "../../data/footer";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  facebook: FaFacebook,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
};

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const year = new Date().getFullYear();

  const sectionClass = isDark
    ? "border-white/10 bg-white/[0.035] hover:border-cyan-400/30 hover:bg-white/[0.06]"
    : "border-violet-100 bg-white/75 hover:border-violet-300 hover:bg-white";

  const headingClass = isDark
    ? "text-white"
    : "text-slate-900";

  const linkClass = isDark
    ? "text-slate-400 hover:text-cyan-300"
    : "text-slate-600 hover:text-violet-600";

  return (
    <footer
      className={`relative isolate overflow-hidden border-t ${isDark
        ? "border-white/10 bg-[#050816] text-white"
        : "border-violet-100 bg-[#F8FAFF] text-slate-900"
        }`}
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 70, 0],
            y: [0, -35, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-violet-500/10 blur-[120px]"
        />

        <motion.div
          animate={{
            x: [0, -60, 0],
            y: [0, 35, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 pb-6 pt-16 sm:px-8 lg:px-12 lg:pt-20">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* BRAND & INTRODUCTION */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-black shadow-lg">
                {/* {footerData.brand.initials} */}
                <img
                  src={footerData.brand.image}
                  alt={footerData.brand.name}
                  className="h-14 w-14 rounded-full object-cover border-2 border-violet-500/40 shadow-lg shadow-violet-500/20"
                />
              </div>

              <div>
                <h2 className={`text-lg font-black tracking-wide ${headingClass}`}>
                  {footerData.brand.name}
                </h2>

                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-500">
                  Personal Portfolio
                </p>
              </div>
            </a>

            <p className={`mt-6 text-sm leading-8 ${linkClass}`}>
              {footerData.brand.description}
            </p>

            {footerData.availability.enabled && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>

                <span className="text-xs font-semibold text-emerald-500">
                  {footerData.availability.text}
                </span>
              </div>
            )}
          </div>

          {/* QUICK LINKS */}
          <div className="border-l-2 border-violet-500/40 pl-5">
            <div className="mb-7 flex items-center gap-2">
              <Sparkles size={17} className="text-violet-500" />
              <h3 className={`text-sm font-extrabold uppercase tracking-[0.16em] ${headingClass}`}>
                Quick Links
              </h3>
            </div>

            <ul className="space-y-4">
              {footerData.navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className={`group inline-flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 ${linkClass}`}
                  >
                    <span className="h-1 w-1 rounded-full bg-violet-500 transition-all group-hover:w-3" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONNECT WITH ME */}
          <div className="border-l-2 border-cyan-500/40 pl-5">
            <div className="mb-7 flex items-center gap-2">
              <Globe size={17} className="text-cyan-500" />
              <h3 className={`text-sm font-extrabold uppercase tracking-[0.16em] ${headingClass}`}>
                Connect With Me
              </h3>
            </div>

            <div className="space-y-5">
              <a
                href={`mailto:${footerData.contact.email}`}
                className={`group flex items-start gap-3 text-sm transition-colors ${linkClass}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-500">
                  <Mail size={17} />
                </span>

                <span className="min-w-0 pt-1.5">
                  <span className="block text-xs opacity-60">Email Address</span>
                  <span className="mt-1 block break-all font-medium">
                    {footerData.contact.email}
                  </span>
                </span>
              </a>

              <div className={`flex items-start gap-3 text-sm ${linkClass}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-500">
                  <MapPin size={17} />
                </span>

                <span className="pt-1.5">
                  <span className="block text-xs opacity-60">Location</span>
                  <span className="mt-1 block font-medium">
                    {footerData.contact.location}
                  </span>
                </span>
              </div>
            </div>

            {/* Social Links */}
            <h4 className={`mb-4 mt-8 text-xs font-bold uppercase tracking-widest ${headingClass}`}>
              Follow Me
            </h4>

            <div className="flex flex-wrap gap-3">
              {footerData.socialLinks
                .filter((social) => social.url && !social.url.startsWith("YOUR_"))
                .map((social) => {
                  const Icon = socialIcons[social.icon];

                  if (!Icon) return null;

                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      whileHover={{ y: -5, scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${sectionClass} ${isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                    >
                      <Icon size={19} />
                    </motion.a>
                  );
                })}
            </div>
          </div>

          {/* LEGAL */}
          <div className="border-l-2 border-blue-500/40 pl-5">
            <div className="mb-7 flex items-center gap-2">
              <Code2 size={17} className="text-blue-500" />
              <h3 className={`text-sm font-extrabold uppercase tracking-[0.16em] ${headingClass}`}>
                Legal Information
              </h3>
            </div>

            <ul className="space-y-4">
              {footerData.legalLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className={`group inline-flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 ${linkClass}`}
                  >
                    {item.name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className={`mt-8 rounded-2xl border p-4 ${sectionClass}`}>
              <p className={`text-xs font-bold ${headingClass}`}>
                Have a project in mind?
              </p>

              <p className={`mt-2 text-xs leading-6 ${linkClass}`}>
                Let's discuss your idea and build something meaningful together.
              </p>

              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-violet-500 transition-colors hover:text-cyan-500"
              >
                Let's Talk
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`my-12 h-px w-full ${isDark
          ? "bg-gradient-to-r from-transparent via-white/15 to-transparent"
          : "bg-gradient-to-r from-transparent via-violet-200 to-transparent"
          }`} />

        {/* COPYRIGHT AREA */}
        <div className="flex flex-col items-center justify-center gap-5 text-center sm:flex-row sm:justify-between">

          <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
            <p className={`text-xs leading-6 ${linkClass}`}>
              © {year} <span className={`font-bold ${headingClass}`}>
                {footerData.brand.name}
              </span>
              . {footerData.bottom.copyright}
            </p>

            <p className={`flex items-center justify-center gap-1 text-xs ${linkClass}`}>
              {footerData.bottom.credit}
              <Heart size={12} className="fill-rose-500 text-rose-500" />
              <span className="font-semibold text-violet-500">
                {footerData.bottom.developer}
              </span>
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
