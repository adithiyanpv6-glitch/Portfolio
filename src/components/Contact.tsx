import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate sending email api call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSent(false), 5000); // Reset status
    }, 1800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="relative py-24">
      {/* Background Mesh overlay */}
      <div className="absolute inset-0 bg-radial-[circle_at_right,rgba(108,99,255,0.03)_0%,transparent_60%] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-cyan uppercase mb-2">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">Contact Me</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-heading text-white">Let's discuss a project</h3>
              <p className="text-slate-400 font-light leading-relaxed">
                I'm open to discussing internships, research collaborations, machine learning initiatives, or full-stack web architectures. Drop a message!
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              
              <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border border-white/5">
                <div className="p-3 bg-dark-surface border border-dark-border/40 text-accent-cyan rounded-lg">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-mono">Email Me</span>
                  <a href="mailto:adithiyanpv6@gmail.com" className="block text-sm font-semibold text-white hover:text-accent-cyan transition-colors">
                    adithiyanpv6@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border border-white/5">
                <div className="p-3 bg-dark-surface border border-dark-border/40 text-accent-purple rounded-lg">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-mono">Call Me</span>
                  <a href="tel:+916282410461" className="block text-sm font-semibold text-white hover:text-accent-cyan transition-colors">
                    +91 6282410461
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border border-white/5">
                <div className="p-3 bg-dark-surface border border-dark-border/40 text-blue-400 rounded-lg">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-mono">Location</span>
                  <span className="block text-sm font-semibold text-white">
                    Thiruvananthapuram, India
                  </span>
                </div>
              </div>

            </div>

            {/* Social icons */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Connect with me</span>
              <div className="flex items-center space-x-3">
                <a
                  href="https://www.linkedin.com/in/adhithiyan-pv/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-dark-surface border border-dark-border hover:border-accent-cyan hover:text-accent-cyan text-slate-400 transition-all cursor-pointer"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={20} />
                </a>
                
                <a
                  href="https://github.com/adhithiyan-pv"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-dark-surface border border-dark-border hover:border-accent-purple hover:text-accent-purple text-slate-400 transition-all cursor-pointer"
                  aria-label="GitHub Profile"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-panel p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="space-y-6 text-left relative z-10">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter name"
                    className="w-full px-4 py-3 rounded-xl bg-dark-surface border border-dark-border focus:border-accent-cyan text-white text-sm outline-none transition-colors focus:shadow-[0_0_15px_rgba(0,212,255,0.08)]"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-dark-surface border border-dark-border focus:border-accent-cyan text-white text-sm outline-none transition-colors focus:shadow-[0_0_15px_rgba(0,212,255,0.08)]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className="w-full px-4 py-3 rounded-xl bg-dark-surface border border-dark-border focus:border-accent-cyan text-white text-sm outline-none transition-colors focus:shadow-[0_0_15px_rgba(0,212,255,0.08)]"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Write message details..."
                  className="w-full px-4 py-3 rounded-xl bg-dark-surface border border-dark-border focus:border-accent-cyan text-white text-sm outline-none resize-none transition-colors focus:shadow-[0_0_15px_rgba(0,212,255,0.08)]"
                />
              </div>

              {/* Submit / Success States */}
              <div className="pt-2">
                {isSent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-center space-x-2 text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl"
                  >
                    <CheckCircle size={18} />
                    <span>Message sent successfully! Thank you.</span>
                  </motion.div>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-bold tracking-wider hover:opacity-90 transition-all flex items-center justify-center space-x-2 uppercase text-xs font-heading cursor-pointer shadow-[0_0_15px_rgba(108,99,255,0.15)] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                )}
              </div>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
