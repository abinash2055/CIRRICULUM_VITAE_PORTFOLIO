
import { motion } from "framer-motion";
import { useTheme } from "../../../context/ThemeContext";
import AboutSkillsScene3D from "./AboutSkillsScene3D";

export default function AboutSkillsDivider() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section
            className={`relative isolate w-full overflow-hidden transition-colors duration-500 ${
                isDark ? "bg-[#050816]" : "bg-[#F8FAFF]"
            }`}
        >
            {/* 3D Scene Area */}
            <div className="relative h-[300px] w-full overflow-hidden sm:h-[360px] lg:h-[420px]">
                <AboutSkillsScene3D isDark={isDark} />

                {/* Background Lighting */}
                <div className="pointer-events-none absolute inset-0 z-[1]">
                    <div
                        className={`absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] ${
                            isDark ? "bg-violet-500/10" : "bg-violet-500/15"
                        }`}
                    />

                    <div
                        className={`absolute left-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full blur-[120px] ${
                            isDark ? "bg-cyan-500/10" : "bg-cyan-500/15"
                        }`}
                    />

                    <div
                        className={`absolute right-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full blur-[120px] ${
                            isDark ? "bg-blue-500/10" : "bg-blue-500/15"
                        }`}
                    />
                </div>
            </div>

            {/* Caption - Below 3D Scene */}
            <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-5 pb-10 pt-2 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="flex flex-col items-center gap-5"
                >
                    {/* Decorative Lines */}
                    <div className="flex items-center gap-3">
                        <span className="h-px w-12 bg-gradient-to-r from-transparent to-violet-500" />

                        <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-500" />
                    </div>

                    {/* Caption Pill */}
                    <div
                        className={`inline-flex w-fit items-center justify-center rounded-full border px-5 py-2 backdrop-blur-xl ${
                            isDark
                                ? "border-white/10 bg-white/[0.04] text-slate-300 shadow-[0_0_30px_rgba(139,92,246,0.12)]"
                                : "border-slate-300/60 bg-white/60 text-slate-600 shadow-[0_0_30px_rgba(99,102,241,0.10)]"
                        }`}
                    >
                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] sm:text-xs">
                            From About to Skills
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
