import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import data from '../../data/portfolio.json';

const { personal } = data;

export default function Resume() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="resume" className="section-padding bg-white dark:bg-[#0A0F1E]">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">My Resume</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">Download CV</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-glass rounded-2xl p-10 text-center shimmer"
          >
            {/* Icon */}
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: 'linear-gradient(135deg, #00D4AA20, #6C63FF20)', border: '2px solid #00D4AA30' }}>
              <FileText size={36} className="text-[#00D4AA]" />
            </div>

            <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-2">
              {personal.name}
            </h3>
            <p className="font-body text-gray-500 dark:text-gray-400 mb-6">
              {personal.title} · {personal.tagline}
            </p>

            {/* Preview Info */}
            <div className="grid grid-cols-3 gap-4 mb-8 p-4 rounded-xl bg-gray-50 dark:bg-white/5">
              {[
                { label: 'Format', value: 'PDF' },
                { label: 'Updated', value: 'Mar 2026' },
                { label: 'Experience', value: 'Fresher' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="font-mono text-xs text-gray-400 dark:text-gray-500">{label}</div>
                  <div className="font-body text-sm font-semibold text-gray-700 dark:text-gray-300 mt-0.5">{value}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={personal.resume} download className="btn-primary flex items-center justify-center gap-2">
                <Download size={16} />
                Download Resume
              </a>
              <a href={personal.resume} target="_blank" rel="noreferrer" className="btn-outline flex items-center justify-center gap-2">
                <Eye size={16} />
                Preview
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
