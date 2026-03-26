import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, MapPin } from 'lucide-react';
import data from '../../data/portfolio.json';

const { education } = data;

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="education" className="section-padding bg-white dark:bg-[#0A0F1E]">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">Academic Background</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">Education</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00D4AA] via-[#6C63FF] to-transparent hidden sm:block" />

          <div className="space-y-10">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="sm:pl-20 relative"
              >
                {/* Dot */}
                <div className="hidden sm:flex absolute left-0 w-12 h-12 rounded-full items-center justify-center text-xl bg-white dark:bg-[#111827] border-2 border-[#00D4AA]/50"
                  style={{ boxShadow: '0 0 20px #00D4AA30' }}>
                  {edu.icon}
                </div>

                <div className="card-glass rounded-2xl p-6 hover:border-[#00D4AA]/20 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">{edu.institution}</h3>
                      <p className="font-body text-[#00D4AA] font-semibold text-sm mt-1">{edu.degree} — {edu.field}</p>
                      <div className="flex items-center gap-2 mt-1.5 text-gray-500 dark:text-gray-400 text-xs font-body">
                        <MapPin size={12} />
                        {edu.location}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs px-3 py-1.5 rounded-full bg-[#00D4AA]/10 text-[#00D4AA] border border-[#00D4AA]/20 block mb-2">
                        {edu.duration}
                      </span>
                      <span className="font-mono text-sm font-bold text-gray-900 dark:text-white">{edu.score}</span>
                    </div>
                  </div>

                  {/* Courses */}
                  <div className="flex items-start gap-3">
                    <BookOpen size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                    <div className="flex flex-wrap gap-1.5">
                      {edu.courses.map((course) => (
                        <span key={course} className="px-2.5 py-1 rounded-lg text-xs font-body bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
