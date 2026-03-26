import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Lightbulb, Layers, Telescope } from 'lucide-react';
import data from '../../data/portfolio.json';

const { research } = data;

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="research" className="section-padding bg-white dark:bg-[#0A0F1E]">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">Ideas & Exploration</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">Research & Interests</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Research Interests */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card-glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-[#6C63FF]/20">
                <Lightbulb size={20} className="text-[#6C63FF]" />
              </div>
              <h3 className="font-display font-bold text-gray-900 dark:text-white">Research Interests</h3>
            </div>
            <ul className="space-y-3">
              {research.interests.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 font-body text-sm text-gray-600 dark:text-gray-400"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6C63FF] flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Applications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-[#00D4AA]/20">
                <Layers size={20} className="text-[#00D4AA]" />
              </div>
              <h3 className="font-display font-bold text-gray-900 dark:text-white">Applications Built</h3>
            </div>
            <ul className="space-y-4">
              {research.applications.map((app, i) => (
                <motion.li
                  key={app.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="border-l-2 border-[#00D4AA]/40 pl-3"
                >
                  <div className="font-body text-sm font-semibold text-gray-800 dark:text-gray-200">{app.name}</div>
                  <div className="font-body text-xs text-gray-500 dark:text-gray-400 mt-0.5">{app.description}</div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Future Interests */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card-glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-[#F59E0B]/20">
                <Telescope size={20} className="text-[#F59E0B]" />
              </div>
              <h3 className="font-display font-bold text-gray-900 dark:text-white">Future Goals</h3>
            </div>
            <ul className="space-y-3">
              {research.futureInterests.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 font-body text-sm text-gray-600 dark:text-gray-400"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
