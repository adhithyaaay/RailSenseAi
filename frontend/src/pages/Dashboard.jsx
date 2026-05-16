import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, RefreshCw, Train, AlertTriangle, CheckCircle2, Zap, Brain, ArrowRight, ShieldAlert, Navigation } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000/api';

export default function Dashboard() {
  const [trains, setTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState('T101');
  const [predictions, setPredictions] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeOffset, setTimeOffset] = useState(0); 
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [boardingStrategy, setBoardingStrategy] = useState(null);
  const [exitRecommendation, setExitRecommendation] = useState(null);
  const [platformHeatmap, setPlatformHeatmap] = useState([]);
  const [rippleAnalysis, setRippleAnalysis] = useState(null);

  useEffect(() => {
    axios.get(`${API_BASE_URL}/trains`)
      .then(res => setTrains(res.data))
      .catch(err => console.error("Error fetching trains:", err));
  }, []);

  const fetchData = async (isManual = false) => {
    if (!selectedTrain) return;
    if (isManual) setIsRefreshing(true);
    
    try {
      if (isManual) {
        await axios.post(`${API_BASE_URL}/refresh/${selectedTrain}`);
      }
      const [predRes, analRes, boardRes, exitRes, heatRes, rippleRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/predict/${selectedTrain}`),
        axios.get(`${API_BASE_URL}/analytics/${selectedTrain}`),
        axios.get(`${API_BASE_URL}/boarding-strategy/${selectedTrain}`),
        axios.get(`${API_BASE_URL}/exit-recommendation/${selectedTrain}`),
        axios.get(`${API_BASE_URL}/platform-heatmap/${selectedTrain}`),
        axios.get(`${API_BASE_URL}/ripple-analysis/${selectedTrain}`)
      ]);
      
      setPredictions(predRes.data);
      setAnalytics(analRes.data);
      setBoardingStrategy(boardRes.data);
      setExitRecommendation(exitRes.data);
      setPlatformHeatmap(heatRes.data);
      setRippleAnalysis(rippleRes.data);
    } catch (err) {
      console.error("Error fetching predictions:", err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      fetchData();
    }, 10000); 
    return () => clearInterval(interval);
  }, [selectedTrain, timeOffset]);

  const speakAlert = () => {
    if (analytics?.best_coach && 'speechSynthesis' in window) {
      const text = `Attention passengers. Coach ${analytics.best_coach} currently has the lowest crowd. Please proceed to coach ${analytics.best_coach} for a comfortable journey.`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Comfortable': return 'from-success/80 to-success/40 border-success/60 shadow-[0_0_30px_rgba(34,197,94,0.4)]';
      case 'Moderate': return 'from-warning/80 to-warning/40 border-warning/60 shadow-[0_0_30px_rgba(245,158,11,0.4)]';
      case 'Crowded': return 'from-danger/80 to-danger/40 border-danger/60 shadow-[0_0_40px_rgba(239,68,68,0.6)]';
      default: return 'from-gray-600 to-gray-800';
    }
  };

  const getProgressColor = (crowd) => {
    if (crowd < 50) return 'bg-gradient-to-r from-success to-green-300 shadow-[0_0_15px_rgba(34,197,94,0.8)]';
    if (crowd < 80) return 'bg-gradient-to-r from-warning to-yellow-300 shadow-[0_0_15px_rgba(245,158,11,0.8)]';
    return 'bg-gradient-to-r from-danger to-red-400 shadow-[0_0_20px_rgba(239,68,68,0.9)]';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pt-24 relative z-10">
      
      {/* Header Controls */}
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="glass-card p-8 rounded-[2rem] mb-12 flex flex-col md:flex-row items-center justify-between gap-8 border-t-2 border-white/40"
      >
        <div className="flex items-center gap-5 w-full md:w-auto">
          <div className="bg-gradient-to-br from-primary to-secondary p-5 rounded-2xl shadow-[0_0_30px_rgba(217,70,239,0.5)]">
            <Train className="text-white w-8 h-8 animate-pulse" />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-black text-white mb-2 uppercase tracking-widest glow-text">Select Train Engine</label>
            <div className="relative">
              <select 
                value={selectedTrain} 
                onChange={(e) => setSelectedTrain(e.target.value)}
                className="bg-dark/50 backdrop-blur-xl border-2 border-primary/50 text-white font-black text-xl rounded-xl px-6 py-3 outline-none focus:border-secondary w-full md:w-72 appearance-none shadow-[0_0_20px_rgba(6,182,212,0.3)] cursor-pointer"
              >
                {trains.map(t => (
                  <option key={t.id} value={t.id}>{t.id} — {t.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/3 bg-white/5 p-5 rounded-2xl border-2 border-white/10">
          <label className="block text-sm font-black text-white mb-3 uppercase tracking-widest flex justify-between glow-text">
            <span>Time Machine</span>
            <span className="text-secondary font-black">
              {timeOffset === 0 ? 'Live Now' : `+${timeOffset} Minutes`}
            </span>
          </label>
          <input 
            type="range" 
            min="0" 
            max="30" 
            step="15"
            value={timeOffset}
            onChange={(e) => setTimeOffset(Number(e.target.value))}
            className="w-full accent-secondary h-3 bg-gray-800 rounded-lg appearance-none cursor-pointer shadow-[0_0_15px_rgba(217,70,239,0.5)]"
          />
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <button 
            onClick={() => fetchData(true)}
            className="flex items-center justify-center gap-2 p-4 bg-white/10 hover:bg-white/20 rounded-2xl border-2 border-white/30 transition-all hover:rotate-180 hover:scale-110 shadow-lg"
          >
            <RefreshCw className={`w-6 h-6 text-primary ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
          <button 
            onClick={speakAlert}
            className="flex-1 md:flex-none flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-secondary to-primary text-white hover:brightness-125 rounded-2xl font-black text-lg transition-all hover:scale-110 active:scale-95 shadow-[0_0_30px_rgba(217,70,239,0.6)]"
          >
            <Volume2 className="w-6 h-6 animate-pulse" />
            Sound Alarm!
          </button>
        </div>
      </motion.div>

      {/* AI Guidance Section */}
      {(boardingStrategy && exitRecommendation) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-8 rounded-[2rem] border-2 border-primary/40 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[50px]"></div>
            <h2 className="text-xl font-black text-white mb-6 flex items-center gap-3">
              <Brain className="w-6 h-6 text-primary animate-pulse" />
              Dynamic Boarding Strategy
            </h2>
            <div className="flex items-center gap-6">
              <div className="bg-primary/20 p-6 rounded-2xl border border-primary/30 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                <div className="text-sm text-gray-400 uppercase tracking-widest font-black mb-1">Proceed To</div>
                <div className="text-3xl font-black text-white">{boardingStrategy.recommended_zone}</div>
                <div className="text-xl font-black text-primary mt-1">Coach {boardingStrategy.recommended_coach}</div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-white font-medium">{boardingStrategy.crowd_reduction_pct}% Crowd Reduction</span>
                </div>
                <div className="flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-secondary" />
                  <span className="text-white font-medium">{boardingStrategy.walking_reduction_pct}% Less Walking</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass-card p-8 rounded-[2rem] border-2 border-success/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-success/20 rounded-full blur-[50px]"></div>
            <h2 className="text-xl font-black text-white mb-6 flex items-center gap-3">
              <Zap className="w-6 h-6 text-success animate-pulse" />
              Smart Exit Recommendation
            </h2>
            <div className="flex items-center gap-6">
              <div className="bg-success/20 p-6 rounded-2xl border border-success/30 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                <div className="text-sm text-gray-400 uppercase tracking-widest font-black mb-1">Fastest Route</div>
                <div className="text-3xl font-black text-white">Exit via {exitRecommendation.fastest_exit_coach}</div>
              </div>
              <div>
                <div className="text-4xl font-black text-success mb-1">-{exitRecommendation.time_saved_mins} mins</div>
                <div className="text-gray-400 font-medium">Estimated Time Saved</div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Platform Heatmap */}
      {platformHeatmap.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xl font-black text-white mb-6 uppercase tracking-widest flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-warning" />
            Predictive Platform Heatmap
          </h2>
          <div className="flex h-16 rounded-2xl overflow-hidden border-2 border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            {platformHeatmap.map((zone, i) => (
              <div 
                key={i} 
                className={`flex-1 flex items-center justify-center font-black text-white relative
                  ${zone.crowd_density > 75 ? 'bg-danger shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]' : 
                    zone.crowd_density > 50 ? 'bg-warning' : 'bg-success'}`}
              >
                {zone.hotspot_warning && (
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                )}
                <span className="relative z-10 drop-shadow-md">{zone.zone_name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analytics Summary */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-8 rounded-[2rem] border-4 border-success/50 flex items-center gap-6 shadow-[0_0_40px_rgba(34,197,94,0.3)] hover:scale-105 transition-transform">
            <div className="p-5 bg-gradient-to-br from-success to-green-500 rounded-2xl shadow-[0_0_20px_rgba(34,197,94,0.8)]"><CheckCircle2 className="text-white w-10 h-10" /></div>
            <div>
              <p className="text-sm font-black text-gray-300 uppercase tracking-widest mb-1">VIP Coach</p>
              <h3 className="text-5xl font-black text-white drop-shadow-lg">{analytics.best_coach}</h3>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8 rounded-[2rem] border-4 border-danger/50 flex items-center gap-6 shadow-[0_0_40px_rgba(239,68,68,0.3)] hover:scale-105 transition-transform animate-pulse-glow">
            <div className="p-5 bg-gradient-to-br from-danger to-red-600 rounded-2xl shadow-[0_0_20px_rgba(239,68,68,0.8)]"><AlertTriangle className="text-white w-10 h-10 animate-ping" /></div>
            <div>
              <p className="text-sm font-black text-gray-300 uppercase tracking-widest mb-1">Danger Zone</p>
              <h3 className="text-5xl font-black text-white drop-shadow-lg">{analytics.worst_coach}</h3>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="glass-card p-8 rounded-[2rem] border-4 border-primary/50 flex items-center gap-6 shadow-[0_0_40px_rgba(6,182,212,0.3)] hover:scale-105 transition-transform">
            <div className="p-5 bg-gradient-to-br from-primary to-cyan-500 rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.8)]"><Zap className="text-white w-10 h-10" /></div>
            <div>
              <p className="text-sm font-black text-gray-300 uppercase tracking-widest mb-1">Total Power</p>
              <h3 className="text-5xl font-black text-white drop-shadow-lg">{analytics.avg_occupancy}%</h3>
            </div>
          </motion.div>
        </div>
      )}

      {/* Coach Cards Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-20 h-20 border-8 border-primary border-t-secondary rounded-full animate-spin shadow-[0_0_30px_rgba(6,182,212,0.8)]"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 perspective-1000">
          <AnimatePresence>
            {predictions.map((p, idx) => {
              const isCrowded = p.status === 'Crowded';
              
              return (
                <motion.div 
                  key={p.coach}
                  initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ delay: idx * 0.05, type: 'spring', bounce: 0.6 }}
                  whileHover={{ y: -20, scale: 1.15, rotateX: 10, rotateY: -10, zIndex: 50 }}
                  className={`glass-card p-6 rounded-3xl border-2 bg-gradient-to-br ${getStatusColor(p.status)} flex flex-col relative overflow-hidden group cursor-pointer`}
                >
                  {isCrowded && (
                    <div className="absolute inset-0 bg-danger/20 animate-pulse pointer-events-none"></div>
                  )}

                  <div className="flex justify-between items-start mb-8 relative z-10">
                    <h3 className="text-5xl font-black text-white drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]">{p.coach}</h3>
                  </div>

                  {/* Ripple Effect Arrows */}
                  {isCrowded && rippleAnalysis?.source_coach === p.coach && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }} 
                      animate={{ opacity: 1, x: 10 }} 
                      transition={{ repeat: Infinity, duration: 1, repeatType: 'reverse' }}
                      className="absolute top-6 right-6 z-20 bg-danger/50 rounded-full p-2"
                    >
                      <ArrowRight className="w-6 h-6 text-white" />
                    </motion.div>
                  )}
                  
                  <div className="w-full mt-auto relative z-10">
                    <div className="flex justify-between text-sm font-black mb-2 uppercase tracking-widest text-white drop-shadow-md">
                      <span>Heat</span>
                      <span className="text-xl">{p.crowd}%</span>
                    </div>
                    <div className="w-full bg-dark/80 rounded-full h-4 mb-6 border-2 border-white/20 overflow-hidden shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${p.crowd}%` }}
                        transition={{ duration: 1.5, type: "spring" }}
                        className={`h-full rounded-full ${getProgressColor(p.crowd)}`} 
                      ></motion.div>
                    </div>
                    
                    <div className="flex justify-between text-sm font-black items-center border-t-2 border-white/20 pt-4 uppercase tracking-widest text-white drop-shadow-md">
                      <span>Vibe</span>
                      <span className="text-xl bg-white/20 px-3 py-1 rounded-xl border border-white/30 backdrop-blur-sm">
                        {p.comfort}/10
                      </span>
                    </div>

                    <div className="mt-4 pt-4 border-t-2 border-white/10 space-y-2">
                      <div className="flex justify-between text-xs font-bold text-gray-300">
                        <span>Movement:</span>
                        <span className={p.movement_difficulty === 'Severe' || p.movement_difficulty === 'Difficult' ? 'text-danger' : 'text-success'}>
                          {p.movement_difficulty}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs font-bold text-gray-300">
                        <span>Toilet Access:</span>
                        <span className={p.toilet_accessibility === 'Poor' ? 'text-danger' : 'text-success'}>
                          {p.toilet_accessibility}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs font-bold text-gray-300">
                        <span>Exit Access:</span>
                        <span className={p.exit_accessibility === 'Poor' ? 'text-danger' : 'text-success'}>
                          {p.exit_accessibility}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
