import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Code2, Target, Zap } from 'lucide-react';
import data from '../../data/portfolio.json';

const { personal } = data;

const timeline = [
  { year: '2020', event: 'Completed 10th — Army Public School, 86.3%', icon: '🏫' },
  { year: '2022', event: 'Completed 12th PCM — Army School Bareilly, 83.4%', icon: '📚' },
  { year: '2023', event: 'Joined LPU — B.Tech CSE', icon: '🎓' },
  { year: '2024', event: 'Built GameHub — First major web project', icon: '🎮' },
  { year: '2025', event: 'Full-Stack Training @ Cipher Schools + 3 Major Projects', icon: '🚀' },
  { year: '2026', event: 'Actively seeking internship / full-time roles', icon: '🌟' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" className="section-padding bg-gray-50/50 dark:bg-[#0D1526]/50">
      <div className="container-max" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">Who am I?</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">About Me</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Cards */}
          <div className="space-y-6">
            {[
              {
                icon: Code2,
                title: 'Who I Am',
                text: personal.bio,
                color: '#00D4AA',
              },
              {
                icon: Target,
                title: 'Career Goal',
                text: personal.careerGoal,
                color: '#6C63FF',
              },
            ].map(({ icon: Icon, title, text, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="card-glass rounded-2xl p-6 group hover:border-[#00D4AA]/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl flex-shrink-0" style={{ background: `${color}20` }}>
                    <Icon size={20} style={{ color }} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 font-body text-sm leading-relaxed">{text}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card-glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl" style={{ background: '#FF6B6B20' }}>
                  <Zap size={20} style={{ color: '#FF6B6B' }} />
                </div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {personal.interests.map((interest) => (
                  <span key={interest}
                    className="px-3 py-1.5 rounded-full text-xs font-medium font-body border border-[#00D4AA]/30 text-[#00D4AA] bg-[#00D4AA]/10"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-3 px-6 py-4 card-glass rounded-xl"
            >
              <MapPin size={18} className="text-[#00D4AA]" />
              <span className="font-body text-sm text-gray-600 dark:text-gray-400">{personal.location}</span>
            </motion.div>
          </div>

          {/* Right: Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-8">My Journey</h3>
            <div className="relative">
              {/* Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D4AA] via-[#6C63FF] to-transparent ml-6" />

              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="flex gap-6 items-start"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl border-2 border-[#00D4AA]/40 bg-white dark:bg-[#111827] shadow-lg"
                      style={{ boxShadow: '0 0 20px #00D4AA20' }}>
                      {item.icon}
                    </div>
                    <div className="pt-2">
                      <span className="font-mono text-xs text-[#00D4AA] font-semibold">{item.year}</span>
                      <p className="font-body text-sm text-gray-700 dark:text-gray-300 mt-0.5 leading-relaxed">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
