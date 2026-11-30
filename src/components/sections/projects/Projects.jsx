
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
    Search,
    X,
    ExternalLink,
    LayoutGrid,
    List,
    FolderGit2,
    Code2,
    ArrowUpRight,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import {
    getHtmlCssProjects,
    getReactProjects,
    getMernStackProjects,
    getPernStackProjects,
    getPythonProjects,
    getAIMLProjects,
} from "../../../data/projects";

import { useTheme } from "../../../context/ThemeContext";
import Project3DScene from "./Project3DScene";

// --------------------------------------------------
// GET PROJECTS FROM SEPARATE DATA FUNCTIONS
// --------------------------------------------------

const projectsByCategory = {
    "HTML/CSS": getHtmlCssProjects(),
    ReactJS: getReactProjects(),
    MERN: getMernStackProjects(),
    PERN: getPernStackProjects(),
    Python: getPythonProjects(),
    "AI/ML": getAIMLProjects(),
};

// Combine all projects for total count and empty-state checks
const projectsData = Object.values(projectsByCategory).flat();

// --------------------------------------------------
// PROJECT CATEGORIES
// --------------------------------------------------

const categories = [
    { name: "All Projects", icon: FolderGit2, value: "all" },
    { name: "HTML/CSS", icon: Code2, value: "HTML/CSS" },
    { name: "ReactJS", icon: Code2, value: "ReactJS" },
    { name: "MERN", icon: FolderGit2, value: "MERN" },
    { name: "PERN", icon: FolderGit2, value: "PERN" },
    { name: "Python", icon: Code2, value: "Python" },
    { name: "AI/ML", icon: Code2, value: "AI/ML" },
];

// --------------------------------------------------
// PROJECT CARD
// --------------------------------------------------

function ProjectCard({
    project,
    index,
    viewMode,
    isDark,
}) {
    const isList = viewMode === "list";

    const cardClass = isDark
        ? "border-white/10 bg-[#0B1224]/75 hover:border-violet-400/40 hover:bg-[#101A32]/90"
        : "border-slate-200/80 bg-white/85 hover:border-violet-300 hover:bg-white";

    const headingClass = isDark ? "text-white" : "text-slate-900";

    const mutedClass = isDark ? "text-slate-400" : "text-slate-600";

    return (
        <motion.article
            layout
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{
                duration: 0.35,
                delay: Math.min(index * 0.04, 0.2),
            }}
            className={`group relative flex overflow-hidden rounded-3xl border shadow-xl shadow-black/[0.03] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-violet-500/10 ${cardClass} ${isList
                    ? "flex-col gap-5 p-4 sm:flex-row sm:items-center sm:p-5"
                    : "flex-col p-4 sm:p-5"
                }`}
        >
            {/* Project Image */}
            <div
                className={`relative shrink-0 overflow-hidden rounded-2xl ${isList
                        ? "h-52 w-full sm:h-40 sm:w-64"
                        : "h-52 w-full"
                    }`}
            >
                {project.image ? (
                    <img
                        src={project.image}
                        alt={`${project.title} project preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div
                        className={`flex h-full w-full items-center justify-center ${isDark
                                ? "bg-gradient-to-br from-violet-950 via-slate-900 to-cyan-950"
                                : "bg-gradient-to-br from-violet-100 via-white to-cyan-100"
                            }`}
                    >
                        <Code2
                            size={58}
                            className="text-violet-500/70 transition-transform duration-500 group-hover:scale-110"
                        />
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    {project.category}
                </span>

                {project.featured && (
                    <span
                        className={`absolute right-3 top-3 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md ${isDark
                                ? "border-amber-300/30 bg-amber-400/20 text-amber-200"
                                : "border-cyan-300 bg-cyan-100 text-cyan-800"
                            }`}
                    >
                        Featured Project
                    </span>
                )}
            </div>

            {/* Project Details */}
            <div className="flex min-w-0 flex-1 flex-col">
                <div>
                    <h3
                        className={`text-xl font-bold transition-colors duration-300 group-hover:text-violet-500 sm:text-2xl ${headingClass}`}
                    >
                        {project.title}
                    </h3>

                    <p className={`mt-3 text-sm leading-7 ${mutedClass}`}>
                        {project.description}
                    </p>
                </div>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                    {(project.technologies || []).map((technology) => (
                        <span
                            key={technology}
                            className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${isDark
                                    ? "border-white/10 bg-white/[0.04] text-slate-300"
                                    : "border-slate-200 bg-slate-50 text-slate-600"
                                }`}
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.githubLink?.trim() && (
                        <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} on GitHub`}
                            className="inline-flex items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-2.5 text-sm font-semibold text-violet-500 transition-all duration-300 hover:border-violet-600 hover:bg-violet-600 hover:text-white"
                        >
                            <FaGithub size={17} />
                            GitHub
                            <ArrowUpRight size={15} />
                        </a>
                    )}

                    {/* Show Live Demo only when URL exists */}
                    {project.liveLink?.trim() && (
                        <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} live demo`}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-violet-500/40"
                        >
                            <ExternalLink size={16} />
                            Live Demo
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
}

// --------------------------------------------------
// MAIN PROJECTS COMPONENT
// --------------------------------------------------

export default function Projects() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [viewMode, setViewMode] = useState("grid");

    // Show More / Show Less state for each category
    const [expandedCategories, setExpandedCategories] = useState({});

    // --------------------------------------------------
    // FILTER PROJECTS AND GROUP THEM BY CATEGORY
    // --------------------------------------------------

    const filteredCategoryGroups = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        const selectedCategories =
            activeCategory === "all"
                ? categories.filter(
                    (category) => category.value !== "all"
                )
                : categories.filter(
                    (category) => category.value === activeCategory
                );

        return selectedCategories
            .map((category) => {
                // Get projects directly from their respective data function
                const categoryProjects =
                    projectsByCategory[category.value] || [];

                const filteredProjects = categoryProjects.filter(
                    (project) => {
                        const searchableContent = [
                            project.title,
                            project.description,
                            project.category,
                            ...(project.technologies || []),
                        ]
                            .filter(Boolean)
                            .join(" ")
                            .toLowerCase();

                        return (
                            !query ||
                            searchableContent.includes(query)
                        );
                    }
                );

                return {
                    ...category,
                    projects: filteredProjects,
                };
            })
            .filter(
                (category) => category.projects.length > 0
            );
    }, [activeCategory, searchQuery]);

    // Total number of projects after filtering
    const totalFilteredProjects = filteredCategoryGroups.reduce(
        (total, category) => total + category.projects.length,
        0
    );

    // --------------------------------------------------
    // THEME CLASSES
    // --------------------------------------------------

    const headingClass = isDark ? "text-white" : "text-slate-900";

    const mutedClass = isDark ? "text-slate-400" : "text-slate-600";

    const searchClass = isDark
        ? "border-white/10 bg-white/[0.06] text-white placeholder:text-slate-500 focus:border-violet-400"
        : "border-slate-200 bg-white/90 text-slate-900 placeholder:text-slate-400 focus:border-violet-400";

    const activeFilterClass =
        "border-violet-500 bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/20";

    const inactiveFilterClass = isDark
        ? "border-white/10 bg-white/[0.04] text-slate-300 hover:border-violet-400/40 hover:text-white"
        : "border-slate-200 bg-white/80 text-slate-600 hover:border-violet-300 hover:text-violet-700";

    const viewButtonClass = (active) =>
        `rounded-xl p-2.5 transition-all duration-300 ${active
            ? "bg-violet-600 text-white shadow-md shadow-violet-500/20"
            : isDark
                ? "text-slate-400 hover:bg-white/10 hover:text-white"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        }`;

    // --------------------------------------------------
    // CLEAR FILTERS
    // --------------------------------------------------

    const clearFilters = () => {
        setActiveCategory("all");
        setSearchQuery("");
    };

    // --------------------------------------------------
    // CATEGORY CARD STYLES
    // --------------------------------------------------

    const categoryCardClass = isDark
        ? "border-white/10 bg-white/[0.035] hover:border-violet-400/30 hover:bg-white/[0.055]"
        : "border-slate-200 bg-white/75 shadow-lg shadow-slate-200/30 hover:border-violet-300";

    // --------------------------------------------------
    // RETURN
    // --------------------------------------------------

    return (
        <section
            id="projects"
            className={`relative isolate overflow-hidden px-4 py-24 transition-colors duration-500 sm:px-6 lg:px-8 ${isDark ? "bg-[#050816]" : "bg-[#F8FAFF]"
                }`}
        >
            {/* 3D Background */}
            <Project3DScene isDark={isDark} />

            {/* Background overlays */}
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <div
                    className={`absolute inset-0 ${isDark
                            ? "bg-[#050816]/55"
                            : "bg-[#F8FAFF]/65"
                        }`}
                />

                <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-500/10 blur-[120px]" />

                <div className="absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

                <div
                    className={`absolute inset-0 ${isDark
                            ? "bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)]"
                            : "bg-[linear-gradient(rgba(99,102,241,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.035)_1px,transparent_1px)]"
                        } bg-[size:55px_55px]`}
                />
            </div>

            {/* Main Content */}
            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-12 max-w-3xl text-center"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-500 backdrop-blur-md">
                        <FolderGit2 size={15} />
                        My Development Journey
                    </span>

                    <h2
                        className={`mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl ${headingClass}`}
                    >
                        My Creative{" "}
                        <span className="bg-gradient-to-r from-violet-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            Projects
                        </span>
                    </h2>

                    <p className={`mx-auto mt-5 max-w-2xl text-base leading-8 ${mutedClass}`}>
                        A collection of projects built with creativity, problem-solving,
                        and modern technologies — from web development to intelligent
                        AI-powered solutions.
                    </p>
                </motion.div>

                {/* Search and View Switcher */}
                <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                    {/* Search */}
                    <div className="relative w-full lg:max-w-md">
                        <Search
                            size={19}
                            className={`absolute left-4 top-1/2 -translate-y-1/2 ${mutedClass}`}
                        />

                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder="Search projects, technologies..."
                            aria-label="Search projects"
                            className={`w-full rounded-2xl border py-3.5 pl-12 pr-12 text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-violet-500/20 ${searchClass}`}
                        />

                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                                className={`absolute right-4 top-1/2 -translate-y-1/2 transition-colors hover:text-violet-500 ${mutedClass}`}
                            >
                                <X size={18} />
                            </button>
                        )}
                    </div>

                    {/* Grid / List Controls */}
                    <div
                        className={`flex w-fit items-center gap-1 rounded-2xl border p-1 backdrop-blur-md ${isDark
                                ? "border-white/10 bg-white/[0.05]"
                                : "border-slate-200 bg-white/80"
                            }`}
                    >
                        <button
                            type="button"
                            onClick={() => setViewMode("grid")}
                            aria-label="Grid view"
                            aria-pressed={viewMode === "grid"}
                            className={viewButtonClass(viewMode === "grid")}
                        >
                            <LayoutGrid size={19} />
                        </button>

                        <button
                            type="button"
                            onClick={() => setViewMode("list")}
                            aria-label="List view"
                            aria-pressed={viewMode === "list"}
                            className={viewButtonClass(viewMode === "list")}
                        >
                            <List size={19} />
                        </button>
                    </div>
                </div>

                {/* CATEGORY FILTERS */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10"
                >
                    <div className="mb-4 flex items-center gap-2">
                        <FolderGit2 size={17} className="text-violet-500" />

                        <h3 className={`text-sm font-bold ${headingClass}`}>
                            Explore Categories
                        </h3>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {categories.map((category) => {
                            const Icon = category.icon;
                            const isActive = activeCategory === category.value;

                            const categoryCount =
                                category.value === "all"
                                    ? projectsData.length
                                    : (
                                        projectsByCategory[category.value] || []
                                    ).length;

                            return (
                                <motion.button
                                    key={category.value}
                                    type="button"
                                    onClick={() =>
                                        setActiveCategory(category.value)
                                    }
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.96 }}
                                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold backdrop-blur-xl transition-all duration-300 ${isActive
                                            ? activeFilterClass
                                            : inactiveFilterClass
                                        }`}
                                >
                                    <Icon size={16} />

                                    <span>{category.name}</span>

                                    <span
                                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${isActive
                                                ? "bg-white/20 text-white"
                                                : isDark
                                                    ? "bg-white/[0.08] text-slate-400"
                                                    : "bg-slate-100 text-slate-500"
                                            }`}
                                    >
                                        {categoryCount}
                                    </span>
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Results Information */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <p className={`text-sm ${mutedClass}`}>
                        Showing{" "}
                        <span className={`font-bold ${headingClass}`}>
                            {totalFilteredProjects}
                        </span>{" "}
                        {totalFilteredProjects === 1 ? "project" : "projects"}
                    </p>

                    {(activeCategory !== "all" || searchQuery) && (
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="text-sm font-semibold text-violet-500 transition-colors hover:text-cyan-500"
                        >
                            Clear filters
                        </button>
                    )}
                </div>

                {/* CATEGORY DASHBOARD CARDS */}
                <AnimatePresence mode="popLayout">
                    {filteredCategoryGroups.length > 0 ? (
                        <motion.div layout className="space-y-8">
                            {filteredCategoryGroups.map(
                                (category, categoryIndex) => {
                                    const CategoryIcon = category.icon;

                                    // Show only 3 projects until expanded
                                    const visibleProjects =
                                        expandedCategories[category.value]
                                            ? category.projects
                                            : category.projects.slice(0, 3);

                                    return (
                                        <motion.section
                                            layout
                                            key={category.value}
                                            initial={{ opacity: 0, y: 25 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 15 }}
                                            transition={{
                                                duration: 0.4,
                                                delay: categoryIndex * 0.06,
                                            }}
                                            className={`group/category relative isolate overflow-hidden rounded-[28px] border p-5 backdrop-blur-xl transition-all duration-500 md:p-8 ${categoryCardClass}`}
                                        >
                                            {/* Category Decorative Glow */}
                                            <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-violet-500/[0.08] blur-[90px]" />

                                            <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-64 w-64 rounded-full bg-cyan-500/[0.07] blur-[90px]" />

                                            {/* Category Heading */}
                                            <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                                                <div className="flex items-center gap-4">
                                                    <div
                                                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${isDark
                                                                ? "border-violet-400/20 bg-violet-500/10 text-violet-400"
                                                                : "border-violet-200 bg-violet-50 text-violet-600"
                                                            }`}
                                                    >
                                                        <CategoryIcon size={23} />
                                                    </div>

                                                    <div>
                                                        <h3
                                                            className={`text-xl font-black sm:text-2xl ${headingClass}`}
                                                        >
                                                            {category.name} Projects
                                                        </h3>

                                                        <p className={`mt-1 text-xs sm:text-sm ${mutedClass}`}>
                                                            Explore my{" "}
                                                            {category.name}{" "}
                                                            development projects.
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Category Count */}
                                                <div className="flex items-center gap-3 sm:justify-end">
                                                    <div className="text-right">
                                                        <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${mutedClass}`}>
                                                            Category
                                                        </p>

                                                        <p className={`mt-1 text-xl font-black tabular-nums ${headingClass}`}>
                                                            {String(
                                                                category.projects.length
                                                            ).padStart(2, "0")}
                                                        </p>
                                                    </div>

                                                    <div className="h-10 w-px bg-gradient-to-b from-transparent via-violet-500/50 to-transparent" />

                                                    <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-500">
                                                        {category.projects.length}{" "}
                                                        {category.projects.length === 1
                                                            ? "Project"
                                                            : "Projects"}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Category Accent Line */}
                                            <div className="mb-7 h-px w-full bg-gradient-to-r from-violet-500/50 via-cyan-400/30 to-transparent" />

                                            {/* Projects Grid / List */}
                                            <motion.div
                                                layout
                                                className={
                                                    viewMode === "grid"
                                                        ? "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
                                                        : "flex flex-col gap-5"
                                                }
                                            >
                                                <AnimatePresence mode="popLayout">
                                                    {visibleProjects.map(
                                                        (project, index) => (
                                                            <ProjectCard
                                                                key={
                                                                    project.id ??
                                                                    project.title
                                                                }
                                                                project={project}
                                                                index={index}
                                                                viewMode={viewMode}
                                                                isDark={isDark}
                                                            />
                                                        )
                                                    )}
                                                </AnimatePresence>
                                            </motion.div>

                                            {/* Show More / Show Less */}
                                            {category.projects.length > 3 && (
                                                <div className="mt-6 flex justify-center">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setExpandedCategories(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    [category.value]:
                                                                        !prev[category.value],
                                                                })
                                                            )
                                                        }
                                                        className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${isDark
                                                                ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/20"
                                                                : "border-violet-300 bg-violet-50 text-violet-700 hover:bg-violet-100"
                                                            }`}
                                                    >
                                                        {expandedCategories[category.value]
                                                            ? "Show Less"
                                                            : "Show More"}
                                                    </button>
                                                </div>
                                            )}

                                            {/* Bottom Accent */}
                                            <div className="mt-7 flex items-center gap-2">
                                                <div className="h-1 w-10 rounded-full bg-violet-500" />
                                                <div className="h-1 w-5 rounded-full bg-cyan-400" />
                                                <div className="h-1 w-2 rounded-full bg-blue-500" />
                                            </div>
                                        </motion.section>
                                    );
                                }
                            )}
                        </motion.div>
                    ) : (
                        /* Empty State */
                        <motion.div
                            key="empty-state"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className={`rounded-3xl border border-dashed px-5 py-20 text-center backdrop-blur-md ${isDark
                                    ? "border-white/15 bg-white/[0.04]"
                                    : "border-slate-300 bg-white/70"
                                }`}
                        >
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500">
                                <FolderGit2 size={30} />
                            </div>

                            <h3 className={`mt-5 text-xl font-bold ${headingClass}`}>
                                No Projects Found
                            </h3>

                            <p className={`mt-2 text-sm ${mutedClass}`}>
                                {projectsData.length === 0
                                    ? "Your projects will appear here once you add them to projects.js."
                                    : "Try another search term or select a different category."}
                            </p>

                            {projectsData.length > 0 && (
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="mt-6 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                                >
                                    Show All Projects
                                </button>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
