import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import data from '../../data/portfolio.json';

const { certificates } = data;

export default function Certificates() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="certificates" className="section-padding bg-gray-50/50 dark:bg-[#0D1526]/60">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">Verified Learning</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">Certificates</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="card-glass rounded-2xl p-6 group flex flex-col shimmer"
            >
              {/* Top */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: `${cert.color}20` }}>
                  {cert.emoji}
                </div>
                <Award size={16} style={{ color: cert.color }} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Info */}
              <div className="flex-1">
                <h3 className="font-display font-bold text-gray-900 dark:text-white text-sm leading-snug mb-2">
                  {cert.name}
                </h3>
                <p className="font-body text-xs font-semibold mb-3" style={{ color: cert.color }}>
                  {cert.issuer}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-white/10">
                <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400 dark:text-gray-500">
                  <Calendar size={11} />
                  {cert.date}
                </div>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs font-body font-semibold transition-colors hover:scale-105 active:scale-95"
                  style={{ color: cert.color }}
                >
                  View <ExternalLink size={11} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
