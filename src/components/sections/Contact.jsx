import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from 'lucide-react';
import data from '../../data/portfolio.json';

const { personal } = data;

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-gray-50/50 dark:bg-[#0D1526]/60">
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[#00D4AA] text-sm tracking-widest uppercase">Let's Talk</span>
          <h2 className="section-title text-gray-900 dark:text-white mt-2">Get In Touch</h2>
          <div className="w-16 h-1 mx-auto rounded-full mt-3" style={{ background: 'linear-gradient(90deg, #00D4AA, #6C63FF)' }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-3">
                Ready to collaborate?
              </h3>
              <p className="font-body text-gray-600 dark:text-gray-400 leading-relaxed">
                Whether you have a project in mind, an internship opportunity, or just want to say hi — my inbox is always open. I'll get back to you as soon as possible!
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
                { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
                { icon: MapPin, label: 'Location', value: personal.location, href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <motion.div
                  key={label}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 p-4 card-glass rounded-xl group"
                >
                  <div className="p-2.5 rounded-lg bg-[#00D4AA]/10 text-[#00D4AA]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-gray-400 dark:text-gray-500">{label}</div>
                    {href ? (
                      <a href={href} className="font-body text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[#00D4AA] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <span className="font-body text-sm font-medium text-gray-700 dark:text-gray-200">{value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="font-mono text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">Find me on</p>
              <div className="flex gap-3">
                {[
                  { icon: Github, href: personal.github, label: 'GitHub', color: '#333' },
                  { icon: Linkedin, href: personal.linkedin, label: 'LinkedIn', color: '#0077B5' },
                  { icon: Mail, href: `mailto:${personal.email}`, label: 'Email', color: '#00D4AA' },
                ].map(({ icon: Icon, href, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 rounded-xl card-glass hover:border-[#00D4AA]/30 transition-all duration-200 text-gray-600 dark:text-gray-300 hover:text-[#00D4AA]"
                    aria-label={label}
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-glass rounded-2xl p-10 flex flex-col items-center justify-center text-center h-full min-h-[400px]"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: '#00D4AA20' }}
                >
                  <CheckCircle size={32} className="text-[#00D4AA]" />
                </motion.div>
                <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                <p className="font-body text-gray-500 dark:text-gray-400 text-sm mb-6">
                  Thanks for reaching out. I'll get back to you soon!
                </p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                  className="btn-outline text-sm">
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="card-glass rounded-2xl p-8 space-y-5">
                <div>
                  <label className="block font-mono text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 font-body text-sm focus:outline-none focus:border-[#00D4AA]/60 focus:ring-2 focus:ring-[#00D4AA]/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 font-body text-sm focus:outline-none focus:border-[#00D4AA]/60 focus:ring-2 focus:ring-[#00D4AA]/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 font-body text-sm focus:outline-none focus:border-[#00D4AA]/60 focus:ring-2 focus:ring-[#00D4AA]/20 transition-all resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-[#0A0F1E] border-t-transparent rounded-full"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
