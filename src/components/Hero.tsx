import { motion } from 'framer-motion';

// Replace these placeholder URLs with your local images once you add them!
// Example local path: '/hero-images/img1.jpg' (If placed inside the 'public/hero-images/' folder)
const COLUMN_1_IMAGES = [
  '/hero-images/img1.jpg',
  '/hero-images/img2.jpg',
  '/hero-images/img3.jpg',
  '/hero-images/img4.jpg',
  '/hero-images/img5.jpg',
];

const COLUMN_2_IMAGES = [
  '/hero-images/img6.jpg',
  '/hero-images/img7.jpg',
  '/hero-images/img8.jpg',
  '/hero-images/img9.jpg',
  '/hero-images/img10.jpg',
];

export default function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Mesh */}
      <div className="bg-mesh" />

      {/* Left Side Info (Aligned to container) */}
      <div className="max-w-7xl mx-auto px-6 w-full flex relative z-10">
        <div className="w-full lg:w-1/2 pr-0 lg:pr-12 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col space-y-6 text-left"
          >
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-serif leading-tight tracking-tight text-slate-900">
                Hi, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-lavender-text to-purple-600 font-heading">
                  Adhithiyan PV
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-xl font-light leading-relaxed font-roboto">
              I build intelligent solutions using Machine Learning, Data Science, and Cyber Security. I specialize in developing modern, real-life AI solutions with a strong focus on Cyber Security, Deep Learning, and Machine Learning concepts.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-slate-900 text-white font-bold tracking-wider hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer font-heading uppercase text-sm"
              >
                View Projects
              </button>
              
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white border border-slate-200 hover:border-accent-lavender-text hover:bg-slate-50 text-slate-700 transition-all shadow-sm hover:shadow-md hover:-translate-y-1 cursor-pointer font-heading uppercase text-sm"
              >
                Contact Me
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side Image Gallery Animation (Full Bleed Edge-to-Edge) */}
      <div className="absolute top-0 right-0 bottom-0 w-full lg:w-1/2 z-0 hidden lg:flex gap-1 p-0 overflow-hidden bg-black/5">
         
         {/* Optional Top/Bottom Fade Gradients so it blends with nav */}
         <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#ffffff] to-transparent z-20 pointer-events-none" />
         <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#ffffff] to-transparent z-20 pointer-events-none" />

         {/* Column 1: Scrolling Up */}
         <div className="flex-1 overflow-hidden relative">
           <motion.div 
             className="flex flex-col gap-1 absolute w-full"
             animate={{ y: ["0%", "-50%"] }}
             transition={{ ease: "linear", duration: 35, repeat: Infinity }}
           >
             {/* Double the array for seamless infinite scrolling */}
             {[...COLUMN_1_IMAGES, ...COLUMN_1_IMAGES].map((src, idx) => (
               <div key={`col1-${idx}`} className="w-full h-64 md:h-[400px] overflow-hidden bg-slate-200">
                 <img 
                    src={src} 
                    alt="Gallery" 
                    className="w-full h-full object-cover" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=500';
                    }}
                  />
               </div>
             ))}
           </motion.div>
         </div>

         {/* Column 2: Scrolling Down */}
         <div className="flex-1 overflow-hidden relative">
           <motion.div 
             className="flex flex-col gap-1 absolute w-full"
             animate={{ y: ["-50%", "0%"] }}
             transition={{ ease: "linear", duration: 40, repeat: Infinity }}
           >
             {[...COLUMN_2_IMAGES, ...COLUMN_2_IMAGES].map((src, idx) => (
               <div key={`col2-${idx}`} className="w-full h-64 md:h-[400px] overflow-hidden bg-slate-200">
                 <img 
                    src={src} 
                    alt="Gallery" 
                    className="w-full h-full object-cover" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=500';
                    }}
                  />
               </div>
             ))}
           </motion.div>
         </div>
      </div>
    </section>
  );
}
