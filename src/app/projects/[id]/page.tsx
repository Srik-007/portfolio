"use client";
import * as React from 'react'; 
import { useParams } from 'next/navigation';
// Path verified as 2 levels up: src/app/projects/[id] -> src/app/data.ts
import { allProjects, Project } from '../../data'; 
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ProjectPage() {
  const params = useParams();
  const id = params?.id;

  // Typing 'p' as 'Project' resolves the TS7006 "Implicit Any" error
  const project = allProjects.find((p: Project) => p.id === id);

  if (!project) return (
    <div className="min-h-screen bg-black text-tron-cyan p-20 uppercase font-mono tracking-widest italic">
      System_Error: Module_Not_Initialized_007
    </div>
  );

  return (
    <main className="min-h-screen bg-black text-white font-mono p-12 relative overflow-hidden">
      {/* Background Grid & Scanline Aesthetic */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f1f50d_1px,transparent_1px),linear-gradient(to_bottom,#00f1f50d_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-tron-cyan/10 to-transparent h-40 w-full animate-scanline pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className={`relative z-10 max-w-5xl mx-auto border ${project.color} p-12 bg-black/60 backdrop-blur-xl transition-all duration-500`}
        style={{ boxShadow: `0 0 40px -15px ${project.glowColor}` }}
      >
        <Link href="/" className="text-[10px] text-tron-cyan hover:underline mb-12 block font-bold tracking-[0.3em] uppercase italic">
          &lt; Return_to_Core
        </Link>
        
        <header className="border-b border-gray-800 pb-10 mb-10">
          <div className="text-tron-orange font-bold text-[10px] tracking-widest uppercase mb-2 italic">Technical_Simulation_Audit</div>
          <h1 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter mb-8">{project.title}</h1>
          
          <a 
            href={project.repo} 
            target="_blank" 
            className={`px-8 py-3 border ${project.color} text-tron-cyan text-xs font-black transition-all duration-300 relative group overflow-hidden inline-block`}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 20px ${project.glowColor}, inset 0 0 10px ${project.glowColor}`;
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.borderColor = 'white';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `none`;
                e.currentTarget.style.color = '';
                e.currentTarget.style.borderColor = '';
            }}
          >
            <span className="relative z-10 uppercase tracking-widest">Access_Source_Code</span>
          </a>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-tron-cyan font-bold text-sm uppercase tracking-widest">&gt; Architectural_Summary</h2>
            <p className="text-gray-400 text-sm leading-relaxed">{project.desc}</p>
            <div className="p-6 border border-gray-900 bg-black/40">
                <h3 className="text-[10px] text-gray-500 font-bold uppercase mb-4 tracking-widest italic">Engineering_Logs:</h3>
                <p className="text-xs text-tron-orange font-bold italic mb-2 underline">{project.metrics}</p>
                <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest">{project.tech}</p>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-tron-cyan font-bold text-sm uppercase tracking-widest">&gt; Architectural_Blueprint</h2>
            <div className="aspect-video border border-gray-800 bg-black/80 relative overflow-hidden group p-4 flex items-center justify-center">
              <div className="absolute inset-0 bg-tron-cyan opacity-5 group-hover:opacity-10 transition-opacity"></div>
              
              {/* Dynamic SVG Injection based on Category */}
              {project.cat === 'RAG' && (
                <svg viewBox="0 0 400 200" className="w-full h-full text-tron-cyan opacity-80">
                  <rect x="20" y="70" width="80" height="60" fill="none" stroke="currentColor" strokeWidth="1" />
                  <text x="60" y="105" textAnchor="middle" fill="currentColor" fontSize="10" className="uppercase italic italic">Docs</text>
                  <path d="M100 100 L140 100" stroke="currentColor" fill="none" markerEnd="url(#arrow)" />
                  <rect x="140" y="60" width="120" height="80" fill="none" stroke="currentColor" strokeWidth="2" className="animate-pulse" />
                  <text x="200" y="105" textAnchor="middle" fill="currentColor" fontSize="12" className="font-bold">FAISS_INDEX</text>
                  <path d="M260 100 L300 100" stroke="currentColor" fill="none" />
                  <rect x="300" y="70" width="80" height="60" fill="none" stroke="currentColor" strokeWidth="1" />
                  <text x="340" y="105" textAnchor="middle" fill="currentColor" fontSize="10" className="uppercase italic">LLM_GEN</text>
                  <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="0" refY="3" orientation="auto"><path d="M0,0 L0,6 L9,3 z" fill="currentColor" /></marker></defs>
                </svg>
              )}

              {project.cat === 'ML' && (
                <svg viewBox="0 0 400 200" className="w-full h-full text-tron-orange opacity-80">
                  <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
                  <text x="100" y="105" textAnchor="middle" fill="currentColor" fontSize="8">IMBALANCED_DATA</text>
                  <path d="M140 100 L180 100" stroke="currentColor" fill="none" className="animate-pulse" />
                  <rect x="180" y="70" width="100" height="60" fill="none" stroke="currentColor" strokeWidth="2" />
                  <text x="230" y="105" textAnchor="middle" fill="currentColor" fontSize="12" className="font-bold">SMOTE_CORE</text>
                  <circle cx="330" cy="100" r="45" fill="none" stroke="currentColor" strokeDasharray="4" />
                  <text x="330" y="105" textAnchor="middle" fill="currentColor" fontSize="8">BALANCED_VECTORS</text>
                </svg>
              )}

              {/* Fallback for other categories */}
              {project.cat !== 'RAG' && project.cat !== 'ML' && (
                <span className="text-[10px] text-gray-700 uppercase font-bold tracking-[0.5em] italic animate-pulse">
                  Telemetry_Stream_Initializing...
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Specialized Space-Truth Telemetry Feed */}
        {project.cat === 'SPACE' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="mt-12 p-8 border border-tron-orange bg-tron-orange/5 font-mono relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-tron-orange/10 blur-3xl rounded-full"></div>
            <h3 className="text-tron-orange text-[10px] font-black uppercase mb-6 tracking-[0.4em] flex justify-between items-center">
              <span>Propulsion_Telemetry_Feed_v2.6</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span> LIVE_STREAM</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 text-[10px] text-gray-400 italic">
              <div className="flex justify-between border-b border-gray-900 pb-2">
                <span>THRUST_VECTOR:</span><span className="text-white font-bold">14.2 kN</span>
              </div>
              <div className="flex justify-between border-b border-gray-900 pb-2">
                <span>CORE_TEMPERATURE:</span><span className="text-white font-bold">1,240°C</span>
              </div>
              <div className="flex justify-between border-b border-gray-900 pb-2">
                <span>STRUCTURAL_INTEGRITY:</span><span className="text-tron-cyan font-bold">98.4%</span>
              </div>
              <div className="flex justify-between border-b border-gray-900 pb-2">
                <span>TRUTH_PROBABILITY:</span><span className="text-tron-orange font-bold uppercase tracking-tighter">UNREACHABLE</span>
              </div>
            </div>
            <p className="mt-6 text-[8px] text-gray-600 uppercase tracking-widest text-right">
              Verified_by_SEDS_Hyderabad_Testing_Protocols
            </p>
          </motion.div>
        )}
      </motion.div>
    </main>
  );
}