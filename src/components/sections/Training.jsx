import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Clock, CheckCircle } from 'lucide-react';
import data from '../../data/portfolio.json';

const { training } = data;

export default function Training() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="experience" className="section-padding bg-gray-50/50 dark:bg-[#0D1526]/60">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">Work & Learning</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">Experience & Training</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8">
          {training.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="card-glass rounded-2xl p-8"
              style={{ borderColor: `${item.color}30` }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl flex-shrink-0" style={{ background: `${item.color}20` }}>
                    <Briefcase size={22} style={{ color: item.color }} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">{item.company}</h3>
                    <p className="font-body font-semibold mt-0.5" style={{ color: item.color }}>{item.role}</p>
                    <span className="inline-block mt-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400">
                      {item.type}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm font-mono text-gray-500 dark:text-gray-400">
                  <Clock size={14} />
                  {item.duration}
                </div>
              </div>

              <ul className="space-y-3">
                {item.responsibilities.map((resp, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + j * 0.08 }}
                    className="flex items-start gap-3 font-body text-sm text-gray-600 dark:text-gray-400"
                  >
                    <CheckCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: item.color }} />
                    {resp}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Seeking */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center p-8 rounded-2xl border-2 border-dashed border-[#00D4AA]/30"
            style={{ background: 'linear-gradient(135deg, #00D4AA08, #6C63FF08)' }}
          >
            <span className="text-4xl block mb-4">🚀</span>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-2">Open to Opportunities</h3>
            <p className="font-body text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              Actively seeking internships and full-time roles in full-stack development. Let's build something great together!
            </p>
            <a href="#contact" className="btn-primary inline-flex mt-6 text-sm">
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
