import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Calendar } from 'lucide-react';
import data from '../../data/portfolio.json';

const { projects } = data;

const allTechs = ['All', ...new Set(projects.flatMap(p => p.tech))];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [filter, setFilter] = useState('All');
  const [hovered, setHovered] = useState(null);

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.tech.includes(filter));

  return (
    <section id="projects" className="section-padding bg-gray-50/50 dark:bg-[#0D1526]/60">
      <div className="container-max" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">What I've built</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">Projects</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 justify-center mb-10"
        >
          {['All', 'React', 'Node.js', 'MongoDB', 'C++', 'JavaScript'].map((tech) => (
            <button
              key={tech}
              onClick={() => setFilter(tech)}
              className={`px-4 py-2 rounded-full text-xs font-body font-semibold transition-all duration-200 border ${
                filter === tech
                  ? 'bg-[#00D4AA] text-[#0A0F1E] border-[#00D4AA]'
                  : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-[#00D4AA]/50 hover:text-[#00D4AA]'
              }`}
            >
              {tech}
            </button>
          ))}
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onHoverStart={() => setHovered(project.id)}
                onHoverEnd={() => setHovered(null)}
                className="card-glass rounded-2xl overflow-hidden group cursor-pointer"
                style={{ border: hovered === project.id ? `1px solid ${project.color}40` : '' }}
              >
                {/* Project Header */}
                <div className="relative h-44 flex items-center justify-center overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${project.color}15, ${project.color}05)` }}>
                  {/* Pattern */}
                  <div className="absolute inset-0 opacity-5"
                    style={{
                      backgroundImage: `repeating-linear-gradient(45deg, ${project.color} 0, ${project.color} 1px, transparent 0, transparent 50%)`,
                      backgroundSize: '20px 20px',
                    }} />
                  <span className="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-500">
                    {project.emoji}
                  </span>
                  <div className="absolute top-3 right-3">
                    <span className="font-mono text-xs px-2 py-1 rounded-full"
                      style={{ background: `${project.color}20`, color: project.color }}>
                      {project.duration.split('–')[0].trim()}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">{project.title}</h3>
                      <p className="font-body text-xs text-gray-500 dark:text-gray-500">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="font-body text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 mb-4">
                    {project.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2 text-xs font-body text-gray-600 dark:text-gray-400">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.color }} />
                        {h}
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-full text-xs font-mono bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 text-xs font-body font-semibold text-gray-700 dark:text-gray-300 hover:text-[#00D4AA] transition-colors">
                      <Github size={14} /> Code
                    </a>
                    {project.live && project.live !== '#' && (
                      <a href={project.live} target="_blank" rel="noreferrer"
                        className="flex items-center gap-2 text-xs font-body font-semibold text-gray-700 dark:text-gray-300 hover:text-[#00D4AA] transition-colors">
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                    <div className="ml-auto flex items-center gap-1 text-xs font-mono text-gray-400 dark:text-gray-600">
                      <Calendar size={11} /> {project.duration}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-gray-400 dark:text-gray-600"
          >
            <span className="text-5xl block mb-4">🔍</span>
            <p className="font-body">No projects found with this filter. Try another!</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
