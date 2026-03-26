import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import data from '../../data/portfolio.json';

const { skills } = data;

const categories = [
  { key: 'languages', label: 'Languages', emoji: '⚡', color: '#F59E0B' },
  { key: 'frontend', label: 'Frontend', emoji: '🎨', color: '#6C63FF' },
  { key: 'backend', label: 'Backend', emoji: '🔧', color: '#00D4AA' },
  { key: 'database', label: 'Database', emoji: '🗄️', color: '#10B981' },
  { key: 'tools', label: 'Tools', emoji: '🛠️', color: '#FF6B6B' },
];

function SkillBar({ name, level, icon, color, inView, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{icon}</span>
          <span className="font-body text-sm font-medium text-gray-700 dark:text-gray-300">{name}</span>
        </div>
        <span className="font-mono text-xs text-gray-500 dark:text-gray-500">{level}%</span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: 'easeOut' }}
          style={{ background: `linear-gradient(90deg, ${color}, #00D4AA)` }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [activeTab, setActiveTab] = useState('languages');

  const activeCategory = categories.find(c => c.key === activeTab);
  const activeSkills = skills[activeTab] || [];

  return (
    <section id="skills" className="section-padding bg-white dark:bg-[#0A0F1E]">
      <div className="container-max" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">What I know</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">Technical Skills</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        {/* All Skills Overview Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className={`p-4 rounded-2xl border text-center transition-all duration-300 ${
                activeTab === cat.key
                  ? 'border-[#00D4AA] bg-[#00D4AA]/10'
                  : 'card-glass hover:border-[#00D4AA]/30'
              }`}
            >
              <div className="text-2xl mb-1">{cat.emoji}</div>
              <div className="font-body text-xs font-medium text-gray-700 dark:text-gray-300">{cat.label}</div>
              <div className="font-mono text-xs text-gray-400 dark:text-gray-500 mt-0.5">{skills[cat.key]?.length} skills</div>
            </motion.button>
          ))}
        </div>

        {/* Active Category Detail */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="card-glass rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">{activeCategory?.emoji}</span>
            <div>
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">{activeCategory?.label}</h3>
              <p className="font-mono text-xs text-[#00D4AA]">{activeSkills.length} technologies</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
            {activeSkills.map((skill, i) => (
              <SkillBar
                key={skill.name}
                {...skill}
                color={activeCategory?.color}
                inView={inView}
                delay={i * 0.1}
              />
            ))}
          </div>
        </motion.div>

        {/* Tech Tags Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <p className="font-mono text-xs text-gray-400 dark:text-gray-600 uppercase tracking-widest mb-4">All Technologies</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {Object.values(skills).flat().map((skill) => (
              <span
                key={skill.name}
                className="px-3 py-1.5 rounded-full text-xs font-body font-medium bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-[#00D4AA]/50 hover:text-[#00D4AA] transition-colors"
              >
                {skill.icon} {skill.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
