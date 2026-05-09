import { Folder, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

type TagColor = "red" | "cyan" | "orange" | "purple" | "green";

interface ProjectTag {
  label: string;
  color: TagColor;
}

interface Project {
  id: number;
  title: string;
  description: string;
  tags: ProjectTag[];
  image: string;
  link: string;
}

const tagColorMap: Record<TagColor, string> = {
  red: "text-red-400 bg-red-400/10 border border-red-400/30",
  cyan: "text-cyan-400 bg-cyan-400/10 border border-cyan-400/30",
  orange: "text-orange-400 bg-orange-400/10 border border-orange-400/30",
  purple: "text-purple-400 bg-purple-400/10 border border-purple-400/30",
  green: "text-green-400 bg-green-400/10 border border-green-400/30",
};

const projects: Project[] = [
  {
    id: 1,
    title: "Enterprise Cloud Red Team Assessment",
    description:
      "Full-scope cloud red team operation targeting AWS/Azure infrastructure. Identified critical misconfigurations, privilege escalation paths, and lateral movement vectors across cloud workloads.",
    tags: [
      { label: "Red Team", color: "red" },
      { label: "Cloud Defense", color: "red" },
    ],
    image: "/assets/siem_2-019d41ca-0720-74df-9e1f-d4c7ab8dfa70.jpg",
    link: "#",
  },
  {
    id: 2,
    title: "SOC Dashboard & Threat Intelligence Platform",
    description:
      "Built a real-time SOC dashboard integrating SIEM with custom threat feeds and IOC tracking, reducing mean detection time by 60%.",
    tags: [
      { label: "Threat Analysis", color: "cyan" },
      { label: "SOC", color: "cyan" },
    ],
    image:
      "/assets/hyas_insight_-_malware_dashboard_with_some_detail_panel-019d41ca-06ea-711c-b488-33ca21aef604.webp",
    link: "#",
  },
  {
    id: 3,
    title: "E-commerce SEO Growth Campaign",
    description:
      "Drove 340% organic traffic growth for a fashion e-commerce brand in 6 months through technical SEO, content strategy, and keyword architecture overhaul.",
    tags: [
      { label: "Digital Marketing", color: "orange" },
      { label: "SEO", color: "orange" },
    ],
    image: "/assets/siem-019d41ca-063f-7749-b2f7-4435f7c90fca.webp",
    link: "#",
  },
  {
    id: 4,
    title: "B2B SaaS Digital Marketing Funnel",
    description:
      "Designed and implemented a full-funnel digital marketing strategy that generated $1.2M in pipeline for a B2B SaaS company using conversion-led campaigns.",
    tags: [
      { label: "Digital Marketing", color: "orange" },
      { label: "SaaS", color: "orange" },
    ],
    image: "/assets/sales-019d41ca-05b6-7108-b72b-f595fe8a22b2.png",
    link: "#",
  },
  {
    id: 5,
    title: "Secure Fintech Web Application",
    description:
      "Developed a security-first fintech web app with end-to-end encryption, 2FA, zero-trust architecture, and real-time threat monitoring dashboards.",
    tags: [
      { label: "Fintech", color: "purple" },
      { label: "Full Stack Development", color: "purple" },
    ],
    image: "/assets/siem3-019d41ca-05ff-7760-a116-4e9a990bbf12.webp",
    link: "#",
  },
  {
    id: 6,
    title: "Cybersecurity Awareness Training Platform",
    description:
      "Built an interactive security awareness platform for corporate employees with phishing simulations, compliance tracking, and gamified learning modules.",
    tags: [
      { label: "Education", color: "green" },
      { label: "Training", color: "green" },
    ],
    image: "/assets/soc-019d41ca-07ed-71a3-96a1-461b06187904.png",
    link: "#",
  },
];

function ProjectCard({
  project,
  index,
  revealed,
  onView,
}: {
  project: Project;
  index: number;
  revealed: boolean;
  onView: (p: Project) => void;
}) {
  return (
    <motion.div
      data-ocid={`projects.item.${index + 1}`}
      initial={{ opacity: 0, y: 32 }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{
        delay: index * 0.1,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative rounded-xl border border-white/10 bg-[#0d0d1a] overflow-hidden flex flex-col transition-colors duration-300 hover:border-cyan-400/40"
      style={{ boxShadow: "0 0 0px rgba(0, 255, 255, 0)" }}
      whileHover={{
        boxShadow: "0 0 24px rgba(0, 255, 255, 0.15)",
        transition: { duration: 0.25 },
      }}
    >
      {/* Screenshot */}
      <div className="relative overflow-hidden h-[200px] flex-shrink-0">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a] via-[#0d0d1a]/20 to-transparent" />
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-white font-bold text-base leading-snug mb-3">
          {project.title}
        </h3>

        <div className="flex flex-wrap gap-2 mb-3">
          {project.tags.map((tag) => (
            <span
              key={tag.label}
              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${tagColorMap[tag.color]}`}
            >
              {tag.label}
            </span>
          ))}
        </div>

        <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">
          {project.description}
        </p>

        {/* Bottom row */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
          <button
            type="button"
            onClick={() => onView(project)}
            className="text-gray-400 hover:text-cyan-400 text-sm transition-colors flex items-center gap-1 font-medium"
          >
            → View Project
          </button>
          <button
            type="button"
            onClick={() => onView(project)}
            data-ocid={`projects.item.${index + 1}.button`}
            className="px-4 py-2 rounded-lg bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 text-sm font-semibold hover:bg-cyan-400/20 hover:border-cyan-400/60 transition-all duration-200"
          >
            View Project
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      data-ocid="projects.modal"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-2xl w-full rounded-2xl overflow-hidden border border-cyan-400/30"
        style={{
          background: "#0d0d1a",
          boxShadow: "0 0 50px rgba(0, 255, 255, 0.12)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          data-ocid="projects.modal.close_button"
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image */}
        <div className="relative h-64 sm:h-72 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d0d1a] to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <h3 className="text-white font-bold text-xl mb-4 leading-snug">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tags.map((tag) => (
              <span
                key={tag.label}
                className={`text-sm px-3 py-1 rounded-full font-semibold ${tagColorMap[tag.color]}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
          <p className="text-gray-300 leading-relaxed text-sm">
            {project.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const revealed = useScrollReveal(ref);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-20 section-reveal ${revealed ? "revealed" : ""}`}
      data-ocid="projects.section"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
            <Folder className="w-4 h-4 text-cyber-cyan" />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-[0.15em] text-foreground">
            Featured <span className="text-cyber-cyan">Projects</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyber-cyan/30 to-transparent ml-4" />
        </div>

        {/* 2×3 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              revealed={revealed}
              onView={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project detail modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
