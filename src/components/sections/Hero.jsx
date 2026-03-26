import { motion } from 'framer-motion';
import { Download, Mail, Github, Linkedin, ArrowDown } from 'lucide-react';
import data from '../../data/portfolio.json';

const { personal } = data;

const floatVariants = {
  animate: {
    y: [0, -16, 0],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
  },
};

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-emerald-50/30 dark:from-[#0A0F1E] dark:via-[#0D1526] dark:to-[#0A1628]" />

      {/* Orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 dark:opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00D4AA, transparent)' }} />
      <div className="absolute bottom-1/3 left-1/5 w-72 h-72 rounded-full opacity-10 dark:opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #6C63FF, transparent)' }} />

      {/* Grid Lines */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,212,170,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,170,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

      <div className="relative z-10 container-max section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00D4AA]/30 bg-[#00D4AA]/10 text-[#00D4AA] text-sm font-mono mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#00D4AA] animate-pulse" />
              Available for opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-gray-900 dark:text-white mb-4"
            >
              {personal.name.split(' ')[0]}{' '}
              <span className="gradient-text">{personal.name.split(' ')[1]}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 font-body mb-6"
            >
              <span className="text-[#00D4AA] font-semibold">{personal.title}</span>
              {' · '}
              {personal.tagline}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-600 dark:text-gray-400 font-body leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            >
              {personal.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            >
              <a href={personal.resume} className="btn-primary flex items-center gap-2" download>
                <Download size={16} />
                View Resume
              </a>
              <a href="#contact" className="btn-outline flex items-center gap-2">
                <Mail size={16} />
                Contact Me
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              {[
                { icon: Github, href: personal.github, label: 'GitHub' },
                { icon: Linkedin, href: personal.linkedin, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${personal.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-xl text-gray-500 dark:text-gray-400 hover:text-[#00D4AA] hover:bg-[#00D4AA]/10 border border-gray-200 dark:border-white/10 transition-all duration-200"
                  aria-label={label}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center order-1 lg:order-2"
          >
            <motion.div variants={floatVariants} animate="animate" className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full blur-2xl opacity-40"
                style={{ background: 'radial-gradient(circle, #00D4AA, #6C63FF)', transform: 'scale(1.1)' }} />

              {/* Image container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-[#00D4AA]/40"
                style={{ boxShadow: '0 0 60px #00D4AA30, 0 0 120px #00D4AA15' }}>
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#0D1526,#111827);gap:8px;">
                        <span style="font-size:72px;">👨‍💻</span>
                        <span style="color:#00D4AA;font-family:monospace;font-size:12px;">Upload profile.jpg</span>
                      </div>
                    `;
                  }}
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-white/10 shadow-lg flex items-center gap-2"
              >
                <span className="text-2xl">🌾</span>
                <div>
                  <div className="text-xs font-mono text-gray-500 dark:text-gray-400">Latest</div>
                  <div className="text-xs font-semibold text-gray-900 dark:text-white">AgroSustain</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                className="absolute -top-4 -right-4 px-4 py-2 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-white/10 shadow-lg flex items-center gap-2"
              >
                <span className="text-2xl">🏆</span>
                <div>
                  <div className="text-xs font-mono text-gray-500 dark:text-gray-400">CGPA</div>
                  <div className="text-xs font-semibold text-gray-900 dark:text-white">8.7 / 10</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 dark:text-gray-600"
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <ArrowDown size={16} />
        </motion.div>
      </div>
    </section>
  );
}
