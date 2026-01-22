"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
// Importing your strictly-typed centralized database
import { allProjects, systemLogs, architectureLogic, Project } from './data';

// Terminal Typing Component for High-Immerison Audit
const Typewriter = ({ text, delay = 20 }: { text: string; delay?: number }) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText((prevText) => prevText + text[currentIndex]);
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, delay, text]);

  return <span>{currentText}</span>;
};

export default function Home() {
  const [activeTab, setActiveTab] = useState('simulations');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filter, setFilter] = useState('ALL');

  const filteredProjects = filter === 'ALL' ? allProjects : allProjects.filter(p => p.cat === filter);
  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? filteredProjects.length - 1 : prev - 1));

  return (
    <main className="min-h-screen bg-black text-white font-mono relative overflow-hidden p-6 md:p-12">
      {/* Background Grid & Global Scanline Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f1f50d_1px,transparent_1px),linear-gradient(to_bottom,#00f1f50d_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-tron-cyan/10 to-transparent h-40 w-full animate-scanline pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <header className="mb-16 border-b border-gray-800 pb-10">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-tron-cyan drop-shadow-[0_0_10px_#00f1f5]">
            SRIKAUSTUBH VIDVATHSAI
          </h1>
          <p className="text-xl text-gray-400 mt-4 max-w-3xl leading-relaxed italic">
            2nd Year Civil Engineering @ <span className="text-white underline">BITS Pilani Hyderabad</span> bridging the gap between <span className="text-tron-orange font-bold uppercase tracking-widest">Physical Engineering</span> and <span className="text-tron-cyan font-bold uppercase tracking-widest">Generative Intelligence</span>.
          </p>
        </header>

        <nav className="flex gap-8 mb-12 border-b border-gray-900 pb-4">
          {['simulations', 'system_logs', 'architecture_logic'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`text-xs tracking-widest uppercase transition-all duration-300 ${activeTab === tab ? 'text-tron-cyan border-b border-tron-cyan pb-4' : 'text-gray-600 hover:text-gray-300'}`}>{tab.replace('_', ' ')}</button>
          ))}
        </nav>

        {/* Tab 1: Project Simulations */}
        {activeTab === 'simulations' && (
          <div className="animate-in fade-in duration-700">
            <div className="flex gap-4 mb-8 overflow-x-auto pb-4 no-scrollbar">
              {['ALL', 'AGENTIC', 'RAG', 'ML', 'SPACE', 'UTILITY'].map(cat => (
                <button key={cat} onClick={() => { setFilter(cat); setCurrentIndex(0); }} className={`text-[10px] px-4 py-1 border transition-all ${filter === cat ? 'border-tron-cyan text-tron-cyan bg-tron-cyan/10' : 'border-gray-800 text-gray-500 hover:border-white'}`}>{cat}</button>
              ))}
            </div>

            <div className="relative flex items-center justify-center min-h-[600px]">
              <button onClick={prevSlide} className="absolute left-[-20px] md:left-[-50px] z-30 text-tron-cyan text-4xl hover:scale-125 transition-transform">{"<"}</button>
              <button onClick={nextSlide} className="absolute right-[-20px] md:right-[-50px] z-30 text-tron-cyan text-4xl hover:scale-125 transition-transform">{">"}</button>

              <AnimatePresence mode="wait">
                <motion.div key={`${filter}-${currentIndex}`} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.5 }} className="w-full max-w-4xl">
                  <Link href={`/projects/${filteredProjects[currentIndex].id}`}>
                    <motion.div whileHover={{ y: -15, boxShadow: `0 20px 50px -15px ${filteredProjects[currentIndex].glowColor}` }} className={`relative group overflow-hidden border ${filteredProjects[currentIndex].color} bg-black/40 backdrop-blur-lg p-12 h-[500px] flex flex-col justify-between cursor-pointer transition-all duration-500`}>
                      <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-30 transition-opacity bg-cover bg-center" style={{ backgroundImage: `url(${filteredProjects[currentIndex].gif})` }}></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-1"></div>
                      
                      <div className="relative z-10">
                        <span className={`text-[10px] font-bold px-3 py-1 border ${filteredProjects[currentIndex].color} text-tron-cyan tracking-[0.2em] mb-8 inline-block italic uppercase animate-pulse`}>
                          {filteredProjects[currentIndex].stat}
                        </span>
                        <h3 className="text-5xl font-black uppercase italic tracking-tighter mb-4 group-hover:text-tron-cyan transition-colors duration-300">
                          {filteredProjects[currentIndex].title}
                        </h3>
                        <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
                          {filteredProjects[currentIndex].desc}
                        </p>
                      </div>

                      <div className="relative z-10 border-t border-gray-800 pt-8">
                        <p className="text-sm text-tron-orange font-bold mb-4 uppercase tracking-widest">
                          {filteredProjects[currentIndex].cat === 'SPACE' ? 'TRUTH_DETECTION:' : 'METRIC_VERIFICATION:'}
                          <span className="ml-2">{filteredProjects[currentIndex].metrics}</span>
                        </p>
                        <div className="text-[10px] text-gray-600 font-bold tracking-[0.3em] uppercase">
                          {filteredProjects[currentIndex].tech}
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Tab 2: System Logs - Terminal Audit Mode */}
        {activeTab === 'system_logs' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            {systemLogs.map((item, i) => (
              <div key={i} className="flex gap-6 border-l border-gray-800 pl-6 relative group">
                <div className="absolute w-2 h-2 bg-tron-cyan -left-[4.5px] top-1 shadow-[0_0_8px_#00f1f5]"></div>
                <div className="flex-1">
                  <span className="text-[10px] text-tron-cyan font-bold mb-1 block tracking-tighter">
                    <Typewriter text={item.id} delay={100} />
                  </span>
                  <h3 className="text-white font-bold uppercase tracking-tight text-lg group-hover:text-tron-cyan transition-colors">
                    {item.org}
                  </h3>
                  <p className="text-xs text-tron-orange font-bold italic mb-2 tracking-widest uppercase">
                    {item.role}
                  </p>
                  <div className="text-xs text-gray-400 leading-relaxed max-w-3xl border-t border-gray-900 mt-2 pt-2">
                    <Typewriter text={item.desc} delay={15} />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Tab 3: Architecture Philosophy - Structural Engineering Bridge */}
        {activeTab === 'architecture_logic' && (
          <motion.section initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-gray-950/50 border border-gray-900 p-8 rounded-sm">
            <h3 className="text-xl font-bold mb-8 text-tron-cyan uppercase tracking-widest text-center border-b border-gray-900 pb-4 shadow-[0_10px_10px_-10px_#00f1f5]">
              Structural_AI_Framework
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {architectureLogic.map((logic, i) => (
                <div key={i} className={`${i !== 0 ? 'border-l border-gray-800 pl-8' : ''} space-y-4`}>
                  <div className="text-tron-orange font-bold text-xs uppercase tracking-widest italic underline underline-offset-8">
                    0{i + 1} {logic.title}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed italic">
                    <Typewriter text={logic.desc} delay={10} />
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        <footer className="mt-20 flex justify-between items-center border-t border-gray-800 pt-8 text-[10px] text-gray-600 uppercase font-bold">
          <div className="animate-pulse">System Version: 2.0.26 // HYDERABAD_CORE_AUTH_VERIFIED</div>
          <div className="flex gap-6">
            <a href="mailto:srikaustubh.160@gmail.com" className="hover:text-tron-cyan transition-colors">[Email_User]</a>
            <a href="/Srikaustubh Resume.pdf" download className="text-tron-cyan hover:underline">[Verify_Credentials.EXE]</a>
          </div>
        </footer>
      </div>
    </main>
  );
}