import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import data from '../../data/portfolio.json';

const { achievements } = data;

const categoryColors = {
  'Competitive Programming': '#00D4AA',
  'Hackathon': '#6C63FF',
  'Leadership': '#F59E0B',
};

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="achievements" className="section-padding bg-white dark:bg-[#0A0F1E]">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">Recognition</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">Achievements</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {achievements.map((item, i) => {
            const color = categoryColors[item.category] || '#00D4AA';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -4 }}
                className="card-glass rounded-2xl p-6 flex items-start gap-5 group"
                style={{ borderColor: `${color}20` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                  style={{ background: `${color}15`, boxShadow: `0 0 20px ${color}20` }}>
                  {item.icon}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="font-display font-bold text-gray-900 dark:text-white text-base">{item.title}</h3>
                  </div>
                  <p className="font-body text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                    {item.description}
                  </p>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium"
                    style={{ background: `${color}15`, color }}>
                    {item.category}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Competitive Programming Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 card-glass rounded-2xl p-8"
        >
          <h3 className="font-display font-bold text-center text-xl text-gray-900 dark:text-white mb-8">
            Competitive Programming
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { platform: 'LeetCode', solved: '100+', emoji: '🟠', color: '#F59E0B' },
              { platform: 'CodeChef', solved: '50+', emoji: '⭐', color: '#6C63FF' },
              { platform: 'HackerRank', solved: '5★', emoji: '🟢', color: '#00D4AA' },
            ].map(({ platform, solved, emoji, color }) => (
              <div key={platform} className="text-center p-4 rounded-xl" style={{ background: `${color}10` }}>
                <div className="text-3xl mb-2">{emoji}</div>
                <div className="font-display font-bold text-2xl" style={{ color }}>{solved}</div>
                <div className="font-body text-xs text-gray-500 dark:text-gray-400 mt-1">{platform}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
