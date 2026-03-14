import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Server, Database, Activity, Code, CloudLightning, Cpu, MemoryStick, BrainCircuit, ShieldAlert } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws';

const CLOUD_COLORS = { aws: '#ff9900', azure: '#0078d4', gcp: '#ea4335' };

export default function Dashboard() {
  const [status, setStatus] = useState({ current_cloud: 'aws', logs: [], costs: {}, metrics: { cpu_percent: 0, ram_percent: 0 } });
  const [data, setData] = useState(null);
  const [mlData, setMlData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [training, setTraining] = useState(false);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    
    ws.onopen = () => {
      setConnected(true);
      console.log("WebSocket connected");
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === "state_update") {
        setStatus(prev => ({
          current_cloud: msg.current_cloud,
          logs: msg.logs,
          costs: msg.costs,
          metrics: msg.metrics
        }));
      }
    };

    ws.onclose = () => setConnected(false);

    return () => ws.close();
  }, []);

  const switchCloud = async (target) => {
    if (target === status.current_cloud || loading) return;
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/switch-cloud`, { target_cloud: target });
      setData(null);
      setMlData(null);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const processData = async () => {
    setProcessing(true);
    try {
      const res = await axios.get(`${API_BASE}/process-data`);
      setData(res.data);
    } catch (e) {
      console.error(e);
    }
    setProcessing(false);
  };

  const trainML = async () => {
    setTraining(true);
    try {
      const res = await axios.get(`${API_BASE}/train-ml`);
      setMlData(res.data.ml_data);
    } catch (e) {
      console.error(e);
    }
    setTraining(false);
  };

  const simulateFailover = async () => {
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/simulate-failover`);
      setData(null);
      setMlData(null);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  if (!connected) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Establishing secure WebSocket connection...</div>;

  const activeColor = CLOUD_COLORS[status.current_cloud];
  const activeGlowClass = `glow-${status.current_cloud}`;

  return (
    <div className="grid-dashboard" style={{ gridTemplateColumns: '7fr 3fr' }}>
      <div className="main-panel">
        
        <div className="glass-panel" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ marginBottom: '0.5rem' }}>ETL Controlplane</h2>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Host DB Engine: <strong style={{ color: activeColor, textTransform: 'uppercase' }}>{status.current_cloud} SQLite</strong>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '12px' }}>
            <button className={`button button-aws ${status.current_cloud === 'aws' ? 'active' : ''}`} onClick={() => switchCloud('aws')} disabled={loading}>
              <Server size={16} /> AWS ETL
            </button>
            <button className={`button button-azure ${status.current_cloud === 'azure' ? 'active' : ''}`} onClick={() => switchCloud('azure')} disabled={loading}>
              <Server size={16} /> Azure ETL
            </button>
            <button className={`button button-gcp ${status.current_cloud === 'gcp' ? 'active' : ''}`} onClick={() => switchCloud('gcp')} disabled={loading}>
              <Server size={16} /> GCP ETL
            </button>
          </div>
        </div>

        <div className="metrics-grid">
          <div className="glass-panel metric-card">
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}><Cpu size={14}/> Node CPU</span>
            <span className={`metric-value ${activeGlowClass}`}>{status.metrics?.cpu_percent || 0.0} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>%</span></span>
          </div>
          <div className="glass-panel metric-card">
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}><MemoryStick size={14}/> Node RAM</span>
            <span className={`metric-value ${activeGlowClass}`}>{status.metrics?.ram_percent || 0.0} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>%</span></span>
          </div>
          <div className="glass-panel metric-card">
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Est. Cost Base</span>
            <span className={`metric-value ${activeGlowClass}`}>${status.costs?.[status.current_cloud] || 0} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>/mo</span></span>
          </div>
          <div className="glass-panel metric-card" style={{ justifyContent: 'center' }}>
             <button className="button" style={{ width: '100%', justifyContent: 'center', borderColor: '#f87171', color: '#f87171' }} onClick={simulateFailover} disabled={loading}>
                <ShieldAlert size={16} /> Force Failover
             </button>
          </div>
        </div>

        <div className="glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
             <h3>Advanced Computation Pipeline</h3>
             <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="button" style={{ background: 'rgba(56, 189, 248, 0.1)', borderColor: '#38bdf8' }} onClick={processData} disabled={processing || loading || training}>
                  <CloudLightning size={16} /> Run Aggregation
                </button>
                <button className="button" style={{ background: 'rgba(168, 85, 247, 0.1)', borderColor: '#a855f7' }} onClick={trainML} disabled={processing || loading || training}>
                  <BrainCircuit size={16} /> Run ML Engine
                </button>
             </div>
          </div>
          
          <div className="pipeline-diagram">
            <div className={`pipeline-node ${loading ? 'active' : ''}`}>
              <Database size={32} />
              <span>ETL Extract</span>
            </div>
            <div className="pipeline-line" style={{ display: loading || processing || training ? 'block' : 'none' }}></div>
            <div className={`pipeline-node ${processing || training ? 'active' : ''}`} style={{ borderColor: activeColor }}>
              <Code size={32} color={activeColor} />
              <span>{status.current_cloud.toUpperCase()} Process</span>
            </div>
            <div className="pipeline-line" style={{ display: data || mlData ? 'block' : 'none' }}></div>
            <div className={`pipeline-node ${data || mlData ? 'active' : ''}`}>
              <Activity size={32} />
              <span>Output</span>
            </div>
          </div>

          {(data || mlData) && (
            <div className="charts-container" style={{ animation: 'fadeIn 0.5s ease' }}>
              {data && (
                <div style={{ display: 'flex', gap: '2rem', marginBottom: mlData ? '2rem' : '0' }}>
                  <div style={{ flex: 1, height: 250 }}>
                    <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Revenue by Category</h4>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data.category_data}>
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                        <YAxis stroke="#94a3b8" fontSize={12} />
                        <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }} />
                        <Bar dataKey="value" fill={activeColor} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={{ flex: 1, height: 250 }}>
                    <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Revenue by Region</h4>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={data.region_data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                          {data.region_data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={[activeColor, '#38bdf8', '#a855f7', '#34d399'][index % 4]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
              {mlData && (
                 <div style={{ height: 300, background: 'rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '8px' }}>
                    <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: '#a855f7' }}><BrainCircuit size={14} style={{verticalAlign: 'middle', marginRight: '5px'}}/> Predicive AI Modeled Growth (SciKit-Learn)</h4>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mlData}>
                        <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                        <YAxis stroke="#94a3b8" fontSize={12} />
                        <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }} />
                        <Legend />
                        <Line type="monotone" dataKey="actual" stroke="#38bdf8" strokeWidth={2} dot={{ r: 4 }} name="Actual Data" />
                        <Line type="monotone" dataKey="predicted" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} name="AI Prediction" />
                      </LineChart>
                    </ResponsiveContainer>
                 </div>
              )}
            </div>
          )}

        </div>
      </div>

      <div className="side-panel">
        <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Live Audit Stream</span>
            <span style={{ fontSize: '10px', background: '#34d399', color: '#000', padding: '2px 6px', borderRadius: '10px', height: 'max-content', alignSelf: 'center' }}>WS CONNECTED</span>
          </h3>
          <div className="logs-list" style={{ flex: 1, maxHeight: '600px' }}>
            {status.logs.map((log, i) => (
              <div key={i} className="log-entry" style={{ animation: 'fadeIn 0.3s ease' }}>
                {log}
              </div>
            )).reverse()}
          </div>
        </div>
      </div>
    </div>
  );
}
