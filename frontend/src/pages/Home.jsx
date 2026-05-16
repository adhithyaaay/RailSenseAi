import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldAlert, Users, Zap, Map, Activity, Clock, Server, ArrowDown, Cpu, ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full relative z-10 overflow-hidden">
      {/* Ultra Flashy Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-4 pt-20 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532105956626-9569c03602f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/90 to-dark"></div>

        <div className="max-w-6xl mx-auto text-center w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.5, duration: 1.2 }}
            className="mb-8 relative"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] bg-gradient-to-r from-primary via-secondary to-primary blur-[80px] opacity-40 animate-pulse-glow -z-10 rounded-[100%]"></div>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white mb-4 leading-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
              RailSense <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary glow-text animate-pulse">AI</span>
            </h1>
            <div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border-2 border-white/30 backdrop-blur-xl mt-4 animate-float shadow-[0_0_30px_rgba(217,70,239,0.4)]">
              <span className="text-xl md:text-2xl font-bold text-white tracking-widest uppercase glow-text">AI Crowd Prediction</span>
            </div>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-12 font-bold leading-relaxed drop-shadow-xl"
          >
            Don't guess. <span className="text-primary font-black">Know</span> before you board. Smart train travel powered by next-gen machine learning.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, type: "spring" }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full sm:w-auto"
          >
            <Link to="/dashboard">
              <button className="group relative px-10 py-5 bg-gradient-to-r from-primary to-secondary text-white font-black text-xl rounded-2xl hover:scale-110 transition-all transform overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.6)]">
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                <span className="relative flex items-center justify-center gap-3">
                  Launch Live App <Zap className="w-6 h-6 group-hover:scale-125 transition-transform animate-pulse" />
                </span>
              </button>
            </Link>
          </motion.div>

          {/* Flashy Train Demo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, type: "spring" }}
            className="mt-28 w-full max-w-5xl mx-auto perspective-1000"
          >
            <div className="flex items-center gap-3 overflow-x-auto pb-10 hide-scrollbar justify-center transform-gpu hover:scale-[1.02] transition-transform duration-500">
              <div className="w-24 h-20 rounded-l-[2rem] bg-gradient-to-r from-gray-800 to-gray-700 flex items-center justify-center border-4 border-primary shadow-[0_0_30px_rgba(6,182,212,0.6)] shrink-0 relative overflow-hidden z-20">
                <div className="w-6 h-6 bg-primary rounded-full animate-ping"></div>
              </div>
              {[1,2,3,4,5,6,7].map((i) => {
                let statusColor = "from-success to-green-400 shadow-[0_0_20px_rgba(34,197,94,0.6)]";
                if (i === 4 || i === 5) statusColor = "from-danger to-red-500 shadow-[0_0_30px_rgba(239,68,68,0.8)] border-red-300";
                else if (i === 3 || i === 6) statusColor = "from-warning to-yellow-400 shadow-[0_0_20px_rgba(245,158,11,0.6)]";

                return (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -20, rotateZ: i%2===0?5:-5, scale: 1.15 }}
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${statusColor} border-2 border-white/50 flex flex-col items-center justify-center shrink-0 relative cursor-pointer z-10 transition-shadow`}
                  >
                    <span className="text-2xl font-black text-white drop-shadow-md">C{i}</span>
                  </motion.div>
                )
              })}
            </div>
            <p className="text-sm font-black text-secondary uppercase tracking-[0.5em] glow-text mt-4">Real-Time Coach Intelligence</p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-10">
            <FeatureCard 
              delay={0.1}
              icon={<Users className="text-danger w-10 h-10" />}
              title="Predictive Loading"
              desc="Our ML engine foresees bottlenecks before they happen, distributing crowds evenly."
              color="danger"
            />
            <FeatureCard 
              delay={0.2}
              icon={<Zap className="text-primary w-10 h-10" />}
              title="Lightning Fast Data"
              desc="Live telemetry updates instantly via FastAPI, ensuring you have the edge."
              color="primary"
            />
            <FeatureCard 
              delay={0.3}
              icon={<ShieldAlert className="text-warning w-10 h-10" />}
              title="Safe Boarding"
              desc="Avoid the rush. Find comfortable seating and drastically reduce platform chaos."
              color="warning"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc, delay, color }) {
  const shadowMap = {
    danger: "shadow-[0_0_40px_rgba(239,68,68,0.3)] hover:shadow-[0_0_60px_rgba(239,68,68,0.6)]",
    primary: "shadow-[0_0_40px_rgba(6,182,212,0.3)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)]",
    warning: "shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:shadow-[0_0_60px_rgba(245,158,11,0.6)]",
  };
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay, type: "spring", bounce: 0.6 }}
      whileHover={{ y: -15, scale: 1.05 }}
      className={`glass-card p-10 rounded-3xl border-2 border-white/20 transition-all duration-300 group ${shadowMap[color]}`}
    >
      <div className={`w-20 h-20 bg-${color}/20 rounded-2xl flex items-center justify-center border-2 border-${color}/50 mb-8 group-hover:rotate-12 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-3xl font-black mb-4 text-white drop-shadow-md">{title}</h3>
      <p className="text-gray-300 text-lg leading-relaxed font-medium">{desc}</p>
    </motion.div>
  )
}
