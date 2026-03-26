import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';
import data from "../data/portfolio.json";

const { personal } = data;

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-gray-900 dark:bg-[#060B18] text-gray-400 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="text-center md:text-left">
            <div className="font-display font-bold text-white text-xl mb-1">{personal.name}</div>
            <div className="font-body text-sm text-gray-500">{personal.title} · {personal.tagline}</div>
          </div>

          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: personal.github },
              { icon: Linkedin, href: personal.linkedin },
              { icon: Mail, href: `mailto:${personal.email}` },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-[#00D4AA]/20 hover:text-[#00D4AA] transition-all"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="font-body text-sm text-gray-500 flex items-center gap-1.5">
            Built with <Heart size={13} className="text-[#00D4AA]" fill="#00D4AA" /> by {personal.name} · {new Date().getFullYear()}
          </p>
          <p className="font-mono text-xs text-gray-600">React + Vite + Tailwind + Framer Motion</p>
          <motion.button
            onClick={scrollTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-[#00D4AA]/20 hover:text-[#00D4AA] transition-all"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
