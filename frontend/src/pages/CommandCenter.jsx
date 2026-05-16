import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Plus, Zap, ShieldAlert, ServerCrash, Users, ArrowRight } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000/api';

export default function CommandCenter() {
  const [networkStatus, setNetworkStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [simulationAction, setSimulationAction] = useState('add_coaches');
  const [simulationValue, setSimulationValue] = useState(1);
  const [simulationResult, setSimulationResult] = useState(null);
  const [simulating, setSimulating] = useState(false);

  useEffect(() => {
    fetchNetworkStatus();
    const interval = setInterval(fetchNetworkStatus, 15000);
    return () => clearInterval(interval);
  }, []);

  const fetchNetworkStatus = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/network-status`);
      setNetworkStatus(res.data);
    } catch (err) {
      console.error("Error fetching network status:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSimulate = async () => {
    setSimulating(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/train-balance-simulation`, {
        action: simulationAction,
        value: simulationValue
      });
      setSimulationResult(res.data);
    } catch (err) {
      console.error("Simulation error:", err);
    } finally {
      setSimulating(false);
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'LOW': return 'text-success shadow-success';
      case 'MEDIUM': return 'text-warning shadow-warning';
      case 'HIGH': return 'text-danger shadow-danger';
      case 'CRITICAL': return 'text-purple-500 shadow-purple-500 animate-pulse';
      default: return 'text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen pt-20">
        <div className="w-24 h-24 border-8 border-primary border-t-secondary rounded-full animate-spin shadow-[0_0_40px_rgba(217,70,239,0.8)]"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pt-24 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary glow-text tracking-tight uppercase">
          AI Command Center
        </h1>
        <p className="text-gray-400 mt-2 font-medium tracking-widest uppercase text-sm">Global Network Intelligence</p>
      </motion.div>

      {/* Network Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Core Status Card */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 rounded-[2rem] border-2 border-white/10 lg:col-span-2 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <h2 className="text-2xl font-black text-white mb-2 flex items-center gap-3">
                <Activity className="w-8 h-8 text-secondary animate-pulse" />
                Network Risk Profile
              </h2>
              <div className={`text-6xl font-black mt-6 drop-shadow-2xl ${getRiskColor(networkStatus?.overall_congestion)}`}>
                {networkStatus?.overall_congestion} RISK
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400 uppercase tracking-widest font-black mb-2">Active Trains</div>
              <div className="text-5xl font-black text-white drop-shadow-md">{networkStatus?.active_trains}</div>
            </div>
          </div>
        </motion.div>

        {/* Live Alerts Card */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 rounded-[2rem] border-2 border-danger/30 shadow-[0_0_30px_rgba(239,68,68,0.1)] overflow-hidden relative"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-danger to-transparent animate-pulse"></div>
          <h2 className="text-xl font-black text-white mb-6 flex items-center gap-3">
            <ShieldAlert className="w-6 h-6 text-danger" />
            Critical Alerts
          </h2>
          {networkStatus?.critical_alerts?.length > 0 ? (
            <div className="space-y-4">
              {networkStatus.critical_alerts.map((alert, i) => (
                <div key={i} className="bg-danger/20 border border-danger/50 p-4 rounded-xl flex items-start gap-3 backdrop-blur-md">
                  <AlertTriangle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
                  <span className="text-white text-sm font-bold">{alert}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-32 flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest text-sm text-center">
              Network operating smoothly.
            </div>
          )}
        </motion.div>
      </div>

      {/* Simulator Section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card p-10 rounded-[2.5rem] border-t-2 border-primary/50 relative overflow-hidden"
      >
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="flex flex-col lg:flex-row gap-12 relative z-10">
          
          {/* Controls */}
          <div className="lg:w-1/3">
            <h2 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
              <ServerCrash className="w-8 h-8 text-primary" />
              Smart Simulator
            </h2>
            <p className="text-gray-400 mb-8 text-sm font-medium">Test structural changes to the network and visualize AI-predicted impact before execution.</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-400 mb-3 uppercase tracking-widest">Select Action</label>
                <select 
                  value={simulationAction}
                  onChange={(e) => setSimulationAction(e.target.value)}
                  className="w-full bg-dark/50 backdrop-blur-xl border-2 border-white/10 text-white font-bold text-lg rounded-xl px-5 py-4 outline-none focus:border-secondary transition-colors cursor-pointer appearance-none"
                >
                  <option value="add_coaches">Add Extra Coaches</option>
                  <option value="increase_frequency">Increase Train Frequency</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-400 mb-3 uppercase tracking-widest">Magnitude Value ({simulationValue})</label>
                <input 
                  type="range" min="1" max="10" 
                  value={simulationValue} onChange={(e) => setSimulationValue(Number(e.target.value))}
                  className="w-full accent-primary h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <button 
                onClick={handleSimulate} disabled={simulating}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-black text-lg transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(217,70,239,0.5)] flex justify-center items-center gap-3 disabled:opacity-50"
              >
                {simulating ? (
                  <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Zap className="w-6 h-6" /> Run AI Simulation
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Visualization */}
          <div className="lg:w-2/3 bg-black/30 rounded-3xl p-8 border border-white/5 flex flex-col justify-center min-h-[300px]">
            {simulationResult ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <h3 className="text-xl font-black text-white mb-6 text-center border-b border-white/10 pb-4">Simulation Results</h3>
                
                <div className="grid grid-cols-3 gap-6 items-center mb-8">
                  {/* Before */}
                  <div className="text-center bg-danger/10 p-6 rounded-2xl border border-danger/20">
                    <div className="text-sm text-gray-400 uppercase tracking-widest font-black mb-2">Before</div>
                    <div className="text-4xl font-black text-danger mb-2">{simulationResult.before_avg_crowd}%</div>
                    <div className="text-sm font-medium text-danger/80">Avg Crowding</div>
                  </div>
                  
                  {/* Arrow */}
                  <div className="flex justify-center">
                    <ArrowRight className="w-12 h-12 text-gray-500 animate-pulse" />
                  </div>
                  
                  {/* After */}
                  <div className="text-center bg-success/10 p-6 rounded-2xl border border-success/30 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                    <div className="text-sm text-gray-400 uppercase tracking-widest font-black mb-2">After Prediction</div>
                    <div className="text-5xl font-black text-success mb-2 drop-shadow-md">{simulationResult.after_avg_crowd}%</div>
                    <div className="text-sm font-medium text-success/80">Avg Crowding</div>
                  </div>
                </div>
                
                <div className="text-center bg-white/5 p-4 rounded-xl border border-white/10 font-medium text-lg text-primary glow-text">
                  "{simulationResult.message}"
                </div>
              </motion.div>
            ) : (
              <div className="text-center text-gray-500 flex flex-col items-center">
                <Users className="w-16 h-16 mb-4 opacity-50" />
                <p className="text-xl font-bold">Awaiting Simulation Parameters</p>
                <p className="text-sm mt-2">Adjust values and run simulation to preview network impact.</p>
              </div>
            )}
          </div>

        </div>
      </motion.div>

    </div>
  );
}
