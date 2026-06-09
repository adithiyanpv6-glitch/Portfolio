import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-slate-50/50 border-y border-slate-200">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900">About Me</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-lavender-text to-accent-purple rounded-full mt-4" />
        </div>

        {/* Centered Layout */}
        <div className="flex flex-col items-center text-center space-y-10">
          
          {/* Centered Avatar Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative group">
              {/* Decorative backgrounds */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent-lavender-text to-accent-purple rounded-3xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity" />
              <div className="absolute -inset-1.5 bg-gradient-to-r from-accent-lavender-text to-accent-purple rounded-3xl opacity-30 group-hover:opacity-50 blur-sm transition-opacity" />
              
              {/* Profile Image Frame */}
                <div className="relative overflow-hidden border border-slate-200 bg-white w-40 h-40 rounded-full shadow-xl">
                  <img 
                    src="/about-me.jpg" 
                    alt="Adhithiyan PV" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
            </div>
          </motion.div>

          {/* Centered Description */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              CyberSecurity Analyst and Machine Learning Engineer
            </h3>
            
            <p className="text-slate-600 font-light leading-relaxed font-roboto max-w-2xl text-justify">
              I am a student of BE Artificial Intelligence and Data Science with hands-on experience in machine learning, cyber security, data science, data analytics, and predictive models. I am deeply passionate about fortifying digital infrastructures against emerging threats while leveraging advanced neural networks to extract actionable insights from complex datasets. My dual expertise empowers me to build intelligent systems that are both highly capable and exceptionally secure.
            </p>

            {/* Quick Profile Details */}
            <div className="flex flex-wrap justify-center gap-6 py-6 border-t border-slate-200 w-full mt-4">
              <div className="flex items-center space-x-2 text-slate-600">
                <MapPin size={18} className="text-accent-lavender-text" />
                <span className="text-sm font-proxima">Thiruvananthapuram</span>
              </div>
              
              <div className="flex items-center space-x-2 text-slate-600">
                <Calendar size={18} className="text-accent-purple" />
                <span className="text-sm font-proxima">BE Student (Sept 2023 - Current)</span>
              </div>
              
              <div className="flex items-center space-x-2 text-slate-600">
                <Briefcase size={18} className="text-purple-500" />
                <span className="text-sm font-medium font-proxima">Currently working at Blackbox Learning, Trivandrum</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
