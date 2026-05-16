import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { Train, Download, Zap } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000/api';

const hourlyTrends = [
  { time: '6 AM', crowd: 30 },
  { time: '9 AM', crowd: 85 },
  { time: '12 PM', crowd: 45 },
  { time: '3 PM', crowd: 50 },
  { time: '6 PM', crowd: 90 },
  { time: '9 PM', crowd: 60 },
  { time: '12 AM', crowd: 20 },
];

export default function Analytics() {
  const [trains, setTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState('T101');
  const [predictions, setPredictions] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    axios.get(`${API_BASE_URL}/trains`).then(res => setTrains(res.data));
  }, []);

  useEffect(() => {
    if (selectedTrain) {
      axios.get(`${API_BASE_URL}/predict/${selectedTrain}`).then(res => setPredictions(res.data));
      axios.get(`${API_BASE_URL}/analytics/${selectedTrain}`).then(res => setAnalytics(res.data));
    }
  }, [selectedTrain]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-4 border-2 border-primary/50 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.6)] backdrop-blur-xl">
          <p className="text-white font-black uppercase mb-1 drop-shadow-md">{label}</p>
          <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary drop-shadow-lg">
            {payload[0].value}% <span className="text-sm text-gray-300">HEAT</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pt-24 relative z-10">

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring" }}
        className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6"
      >
        <div>
          <h1 className="text-6xl font-black mb-2 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary glow-text uppercase">Data Matrix</h1>
          <p className="text-xl font-bold text-gray-300 drop-shadow-md">Deep dive into real-time analytics.</p>
        </div>
        <div className="glass-card px-8 py-4 rounded-3xl flex items-center gap-5 border-2 border-white/20 shadow-[0_0_30px_rgba(217,70,239,0.3)]">
          <Train className="text-secondary w-8 h-8 animate-pulse" />
          <select 
            value={selectedTrain} 
            onChange={(e) => setSelectedTrain(e.target.value)}
            className="bg-transparent border-none text-white font-black text-2xl outline-none cursor-pointer pr-4"
          >
            {trains.map(t => (
              <option key={t.id} value={t.id} className="bg-[#0f172a] text-lg">{t.id} - {t.name}</option>
            ))}
          </select>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        {/* Bar Chart - Coach Occupancy */}
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="glass-card p-8 rounded-[2.5rem] border-2 border-primary/30 shadow-[0_0_40px_rgba(6,182,212,0.2)] hover:shadow-[0_0_60px_rgba(6,182,212,0.5)] transition-shadow"
        >
          <h2 className="text-2xl font-black mb-8 text-white tracking-widest uppercase flex items-center gap-3">
            <Zap className="text-primary w-8 h-8 animate-pulse" /> Live Coach Heatmap
          </h2>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={predictions} margin={{ top: 5, right: 0, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={1}/>
                    <stop offset="95%" stopColor="#d946ef" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="coach" stroke="#fff" tickLine={false} axisLine={false} tick={{fontFamily: 'Inter', fontWeight: 900, fontSize: 16}} />
                <YAxis stroke="#fff" tickLine={false} axisLine={false} tick={{fontFamily: 'Inter', fontWeight: 900, fontSize: 16}} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.1)'}} />
                <Bar 
                  dataKey="crowd" 
                  fill="url(#colorBar)" 
                  radius={[10, 10, 0, 0]} 
                  animationDuration={1500}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Area Chart - Hourly Trend */}
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", delay: 0.4 }}
          className="glass-card p-8 rounded-[2.5rem] border-2 border-secondary/30 shadow-[0_0_40px_rgba(217,70,239,0.2)] hover:shadow-[0_0_60px_rgba(217,70,239,0.5)] transition-shadow"
        >
          <h2 className="text-2xl font-black mb-8 text-white tracking-widest uppercase flex items-center gap-3">
            <Zap className="text-secondary w-8 h-8 animate-pulse" /> Predictive Wave
          </h2>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyTrends} margin={{ top: 5, right: 0, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d946ef" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="#fff" tickLine={false} axisLine={false} tick={{fontFamily: 'Inter', fontWeight: 900, fontSize: 16}} />
                <YAxis stroke="#fff" tickLine={false} axisLine={false} tick={{fontFamily: 'Inter', fontWeight: 900, fontSize: 16}} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: '#d946ef', strokeWidth: 2, strokeDasharray: '5 5' }} />
                <Area 
                  type="monotone" 
                  dataKey="crowd" 
                  stroke="#d946ef" 
                  strokeWidth={5}
                  fillOpacity={1} 
                  fill="url(#colorWave)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { label: "AI Confidence", value: "99.9%", color: "text-success", shadow: "shadow-[0_0_30px_rgba(34,197,94,0.3)]" },
          { label: "Rush Hour Alert", value: analytics?.peak_hour || '--', color: "text-danger", shadow: "shadow-[0_0_30px_rgba(239,68,68,0.3)]" },
          { label: "Network Capacity", value: `${analytics?.avg_occupancy || 0}%`, color: "text-primary", shadow: "shadow-[0_0_30px_rgba(6,182,212,0.3)]" }
        ].map((item, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: 0.5 + i*0.1 }}
            whileHover={{ scale: 1.05 }}
            className={`glass-card p-8 rounded-3xl flex flex-col justify-center items-center border-2 border-white/10 ${item.shadow}`}
          >
            <span className="text-sm font-black text-gray-300 uppercase tracking-widest mb-3">{item.label}</span>
            <span className={`text-5xl font-black ${item.color} drop-shadow-lg`}>{item.value}</span>
          </motion.div>
        ))}
        
        <motion.button 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.8 }}
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="glass-card p-8 rounded-3xl flex flex-col items-center justify-center gap-4 border-2 border-secondary/50 shadow-[0_0_30px_rgba(217,70,239,0.4)] group bg-gradient-to-br from-secondary/20 to-primary/20"
        >
          <Download className="w-12 h-12 text-white group-hover:scale-125 transition-transform animate-bounce" />
          <span className="text-xl font-black text-white tracking-widest uppercase glow-text">Export</span>
        </motion.button>
      </div>
    </div>
  );
}
