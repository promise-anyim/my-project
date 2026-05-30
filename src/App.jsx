import React, { useState } from 'react';
import {
  Shield,
  Globe,
  Eye,
  Ship,
  Plane,
  Lock,
  Server,
  Radio,
  Users,
  Activity,
  AlertTriangle,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-[#080d14] text-slate-100 font-sans flex flex-col antialiased selection:bg-cyan-500/30">
      <header className="border-b border-slate-800 bg-[#0c131d] px-6 py-3 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Shield className="h-6 w-6 text-cyan-500 animate-pulse" />
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-slate-200">National Security & Defense GEOINT Suite</h1>
            <p className="text-xs text-slate-500 font-medium">Defense-Grade Intelligence System</p>
          </div>
        </div>
        <div className="flex items-center gap-6 text-xs font-mono text-slate-400">
          <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded text-emerald-400 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            SECURE CLOUD INFRASTRUCTURE SECURE [cite: 12]
          </div>
          <div>18:42:31 UTC</div>
          <div className="text-slate-500">COL. J. Anderson</div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 border-r border-slate-800 bg-[#0a1018] p-4 flex flex-col justify-between shrink-0">
          <div className="space-y-1">
            <div className="px-3 mb-4 text-[10px] font-bold uppercase tracking-widest text-slate-500">GEOINT Command [cite: 1]</div>
            {[
              { id: 'dashboard', label: 'Global Dashboard', icon: Globe },
              { id: 'surveillance', label: 'Surveillance & Feeds', icon: Eye },
              { id: 'maritime', label: 'Maritime Domain', icon: Ship },
              { id: 'airspace', label: 'Airspace Monitoring', icon: Plane },
              { id: 'infrastructure', label: 'Critical Infra', icon: Server },
              { id: 'sharing', label: 'Secure Intelligence', icon: Users },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-cyan-950/40 border border-cyan-800/60 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-auto bg-slate-900/50 border border-slate-800/80 rounded-lg p-3">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Radio className="h-3 w-3 text-cyan-500" /> Active GEOINT Core [cite: 1]
            </h4>
            <div className="text-[11px] text-slate-500 leading-relaxed space-y-1">
              <p>• Maxar High-Res</p>
              <p>• Planet Daily Monitor</p>
              <p>• Airbus Intel Services [cite: 22]</p>
            </div>
          </div>
        </aside>

        <main className="flex-1 p-6 overflow-y-auto bg-[#080d14]">
          {activeTab === 'dashboard' && <GlobalDashboardView />}
          {activeTab === 'surveillance' && <SurveillanceView />}
          {activeTab === 'maritime' && <MaritimeView />}
          {activeTab === 'airspace' && <AirspaceView />}
          {activeTab === 'infrastructure' && <InfrastructureView />}
          {activeTab === 'sharing' && <SecureSharingView />}
        </main>
      </div>
    </div>
  );
}

function GlobalDashboardView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 border border-slate-800 bg-[#0c131d] rounded-xl overflow-hidden relative group shadow-2xl">
          <div className="border-b border-slate-800 bg-slate-900/40 px-4 py-3 flex justify-between items-center">
            <span className="text-xs font-bold tracking-wider text-slate-300 flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-cyan-500" /> GLOBAL LAYOUT OVERVIEW [cite: 1]
            </span>
            <span className="text-[10px] font-mono text-slate-500">LAT: 34.0522° N | LON: 118.2437° W</span>
          </div>
          <div className="h-96 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0f18] to-[#060a10] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:24px_24px]" />
            <div className="absolute border border-cyan-500/20 rounded-full h-72 w-72 animate-spin duration-10000 flex items-center justify-center">
              <div className="border border-dashed border-cyan-500/40 rounded-full h-48 w-48" />
            </div>
            <div className="absolute top-1/3 left-1/4 bg-rose-500/10 border border-rose-500/50 p-2 rounded text-center backdrop-blur-sm animate-pulse">
              <div className="text-[9px] font-bold text-rose-400">ZONE CONFLICT DELTA</div>
              <div className="text-[8px] font-mono text-rose-500">THREAT DETECTED [cite: 14]</div>
            </div>
            <div className="absolute bottom-1/4 right-1/3 bg-cyan-500/10 border border-cyan-500/50 p-2 rounded text-center backdrop-blur-sm">
              <div className="text-[9px] font-bold text-cyan-400">SAT-05 TRACKING</div>
              <div className="text-[8px] font-mono text-cyan-500">MAXAR RECON LIVE</div>
            </div>
            <div className="z-10 text-center pointer-events-none">
              <div className="text-slate-600 font-mono text-xs tracking-widest uppercase mb-1">Tactical Imagery Vector Engine</div>
              <div className="text-[10px] text-slate-500 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">Operational Layers Active</div>
            </div>
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0c131d] rounded-xl p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Live Operational Overview</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-rose-950/20 border border-rose-900/50 rounded-lg p-3">
                <div className="text-2xl font-bold text-rose-500 tracking-tight">23</div>
                <div className="text-[10px] font-medium text-rose-400/80 uppercase">Active Threats [cite: 14]</div>
              </div>
              <div className="bg-amber-950/20 border border-amber-900/50 rounded-lg p-3">
                <div className="text-2xl font-bold text-amber-500 tracking-tight">12</div>
                <div className="text-[10px] font-medium text-amber-400/80 uppercase">Watchlist Targets</div>
              </div>
              <div className="bg-cyan-950/20 border border-cyan-900/50 rounded-lg p-3">
                <div className="text-2xl font-bold text-cyan-500 tracking-tight">7</div>
                <div className="text-[10px] font-medium text-cyan-400/80 uppercase">Active Missions</div>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/60 rounded-lg p-3">
                <div className="text-2xl font-bold text-slate-300 tracking-tight">156</div>
                <div className="text-[10px] font-medium text-slate-400 uppercase">Tracked Assets</div>
              </div>
            </div>
          </div>

          <div>
            <div className="border-t border-slate-800/80 pt-3">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Real-Time Threat Feed [cite: 14]</span>
                <span className="text-[9px] text-rose-500 animate-pulse font-mono">● LIVE</span>
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                <div className="bg-slate-950 border-l-2 border-rose-600 p-2 text-[11px]">
                  <div className="flex justify-between font-bold text-rose-400 mb-0.5">
                    <span>High-Speed Vessel Infraction</span>
                    <span>18:41</span>
                  </div>
                  <p className="text-slate-400 text-[10px]">Restricted Maritime Zone Breach detected via AIS cross-reference [cite: 5, 14].</p>
                </div>
                <div className="bg-slate-950 border-l-2 border-amber-500 p-2 text-[11px]">
                  <div className="flex justify-between font-bold text-amber-400 mb-0.5">
                    <span>Drone Activity Signal</span>
                    <span>18:39</span>
                  </div>
                  <p className="text-slate-400 text-[10px]">Unidentified UAV cluster crossing Sector A1 perimeter [cite: 4, 14].</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <BorderIntelligenceCard />
        <ThreatDashboardCard />
        <SecureFeaturesCard />
      </div>
    </div>
  );
}

function SurveillanceView() {
  const feeds = [
    { title: 'SAT-1 | Sector A1', type: 'Satellite Feed (Maxar)', status: 'LIVE', color: 'text-cyan-400' },
    { title: 'DRONE ALPHA 1', type: 'Recon Flight Stream', status: 'LIVE', color: 'text-amber-400' },
    { title: 'THERMAL - NORTH', type: 'Perimeter Thermal Matrix', status: 'LIVE', color: 'text-rose-400' },
    { title: 'RADAR - AIR DEF', type: 'Airspace Sweeper Array', status: 'STANDBY', color: 'text-slate-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <h2 className="text-base font-bold text-slate-200 tracking-wide uppercase flex items-center gap-2">
          <Eye className="h-4 w-4 text-cyan-500" /> Surveillance Monitoring Matrix [cite: 3]
        </h2>
        <span className="text-xs bg-slate-900 px-3 py-1 rounded border border-slate-800 text-slate-400 font-mono">4 Streams Active</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {feeds.map((feed, idx) => (
          <div key={idx} className="border border-slate-800 bg-[#0c131d] rounded-xl overflow-hidden shadow-lg">
            <div className="bg-slate-900/60 border-b border-slate-800/80 px-4 py-2.5 flex justify-between items-center">
              <span className="text-xs font-bold font-mono text-slate-300">{feed.title}</span>
              <span className={`text-[10px] font-mono font-bold ${feed.color}`}>{feed.status}</span>
            </div>
            <div className="h-48 bg-[#05090f] flex flex-col items-center justify-center p-4 relative">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
              <Radio className="h-8 w-8 text-slate-700 mb-2 animate-pulse" />
              <div className="text-xs font-mono text-slate-500 font-semibold">{feed.type}</div>
              <div className="text-[10px] font-mono text-slate-600 mt-1">Resolution Optimized // Stream Secure</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MaritimeView() {
  const vessels = [
    { id: 'Vessel-7421', type: 'Cargo Ship', flag: 'Unknown', speed: '18.7 kts', status: 'Under Monitoring', color: 'border-amber-500/40' },
    { id: 'Vessel-5380', type: 'Fishing Vessel', flag: 'Neutral', speed: '12.4 kts', status: 'Verified Safe', color: 'border-slate-800' },
    { id: 'Vessel-2217', type: 'Tanker', flag: 'Unknown', speed: '22.1 kts', status: 'Tactical Flag Alert', color: 'border-rose-500/40' },
  ];

  return (
    <div className="border border-slate-800 bg-[#0c131d] rounded-xl p-4 space-y-4 shadow-xl">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
        <Ship className="h-4 w-4 text-cyan-500" /> Maritime Domain Awareness
      </h3>
      <div className="space-y-3">
        {vessels.map((v, i) => (
          <div key={i} className={`bg-slate-950 p-3 rounded-lg border ${v.color} flex flex-col sm:flex-row justify-between sm:items-center gap-2`}>
            <div>
              <div className="text-xs font-bold text-slate-200 font-mono">{v.id}</div>
              <div className="text-[10px] text-slate-500">{v.type} • Flag: {v.flag}</div>
            </div>
            <div className="text-right flex sm:flex-col justify-between sm:justify-center items-center sm:items-end text-[11px] font-mono">
              <span className="text-slate-300 font-semibold">{v.speed}</span>
              <span className={`text-[10px] ${v.status.includes('Alert') || v.status.includes('Monitoring') ? 'text-amber-400' : 'text-slate-500'}`}>{v.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AirspaceView() {
  const aircrafts = [
    { callsign: 'AFR204', type: 'Commercial Boeing 777', altitude: 'FL250', speed: '482 kts', status: 'Normal Route' },
    { callsign: 'UAV-091', type: 'Drone - Military Spec', altitude: '1200 ft', speed: '85 kts', status: 'Unauthorized Perimeter Breach', alert: true },
    { callsign: 'RCH557', type: 'C-17 Globemaster', altitude: 'FL290', speed: '430 kts', status: 'Military Cargo Cleared' },
  ];

  return (
    <div className="border border-slate-800 bg-[#0c131d] rounded-xl p-4 space-y-4 shadow-xl">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
        <Plane className="h-4 w-4 text-cyan-500" /> Airspace Monitoring Array
      </h3>
      <div className="space-y-2.5">
        {aircrafts.map((ac, idx) => (
          <div key={idx} className={`p-3 rounded-lg text-xs font-mono transition-all ${ac.alert ? 'bg-rose-950/20 border border-rose-900/60' : 'bg-slate-950 border border-slate-800'}`}>
            <div className="flex justify-between items-center mb-1">
              <span className={`font-bold ${ac.alert ? 'text-rose-400' : 'text-cyan-400'}`}>{ac.callsign}</span>
              <span className="text-[10px] text-slate-500">{ac.altitude} // {ac.speed}</span>
            </div>
            <p className="text-slate-400 text-[11px] font-sans">{ac.type}</p>
            <p className={`text-[10px] font-sans mt-1 ${ac.alert ? 'text-rose-400 font-semibold' : 'text-slate-500'}`}>{ac.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function InfrastructureView() {
  const assets = [
    { name: 'Power Plant Alpha', status: 'Operational', color: 'text-emerald-400' },
    { name: 'Oil Refinery Bravo', status: 'High Risk Alert', color: 'text-rose-400' },
    { name: 'Port Charlie Terminal', status: 'Operational', color: 'text-emerald-400' },
    { name: 'Comm Tower Delta', status: 'Under Maintenance', color: 'text-amber-400' },
  ];

  return (
    <div className="border border-slate-800 bg-[#0c131d] rounded-xl p-4 space-y-4 shadow-xl">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
        <Server className="h-4 w-4 text-cyan-500" /> Critical Infrastructure Protection
      </h3>
      <div className="divide-y divide-slate-800/80">
        {assets.map((asset, i) => (
          <div key={i} className="py-2.5 flex justify-between items-center first:pt-0 last:pb-0">
            <span className="text-xs font-medium text-slate-300">{asset.name}</span>
            <span className={`text-[11px] font-mono font-bold px-2 py-0.5 bg-slate-950 border border-slate-800 rounded ${asset.color}`}>
              {asset.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecureSharingView() {
  const comms = [
    { sender: 'COL. Anderson', msg: 'Suspicious vessel detected in Zone 14. Requesting asset verification.', channel: '#maritime-ops' },
    { sender: 'Intel Analyst', msg: 'Cross-referencing with MISP intelligence database. Stand by.', channel: '#border-ops' },
    { sender: 'Maritime Unit 7', msg: 'Unit 7 is en route to intercept. ETA 15 minutes.', channel: '#maritime-ops' },
  ];

  return (
    <div className="border border-slate-800 bg-[#0c131d] rounded-xl p-4 space-y-4 shadow-xl">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
        <Users className="h-4 w-4 text-cyan-500" /> Secure Intelligence Sharing Network [cite: 9]
      </h3>
      <div className="space-y-3 max-h-72 overflow-y-auto">
        {comms.map((c, i) => (
          <div key={i} className="bg-slate-950 p-2.5 rounded border border-slate-800/80 text-xs">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-cyan-400 font-mono">{c.sender}</span>
              <span className="text-[10px] text-slate-500 font-mono">{c.channel}</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">{c.msg}</p>
          </div>
        ))}
      </div>
      <div className="pt-2">
        <input
          type="text"
          placeholder="Transmit an encrypted message stream... [cite: 11]"
          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50"
          disabled
        />
      </div>
    </div>
  );
}

function BorderIntelligenceCard() {
  return (
    <div className="border border-slate-800 bg-[#0c131d] rounded-xl p-4 space-y-3">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
        <Activity className="h-4 w-4 text-cyan-500" /> Border Intelligence System
      </h3>
      <div className="space-y-2">
        <div className="flex justify-between text-xs border-b border-slate-800/60 pb-1.5">
          <span className="text-slate-400">Crossing Attempts (Today)</span>
          <span className="font-mono font-bold text-rose-400">14</span>
        </div>
        <div className="flex justify-between text-xs border-b border-slate-800/60 pb-1.5">
          <span className="text-slate-400">Detected Movements</span>
          <span className="font-mono font-bold text-amber-400">27</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-400">Active Surveillance Sectors</span>
          <span className="font-mono font-bold text-cyan-400">12</span>
        </div>
      </div>
    </div>
  );
}

function ThreatDashboardCard() {
  return (
    <div className="border border-slate-800 bg-[#0c131d] rounded-xl p-4 space-y-3">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 text-rose-500" /> Threat Intelligence Dashboard [cite: 8]
      </h3>
      <div className="flex items-center gap-4 bg-slate-950 p-3 rounded-lg border border-rose-950/40">
        <div className="text-center bg-rose-950/40 border border-rose-800/60 px-3 py-2 rounded">
          <div className="text-xs font-black text-rose-500 font-mono tracking-wide">HIGH</div>
          <div className="text-[9px] text-slate-400 uppercase font-bold">Severity</div>
        </div>
        <div className="text-xs space-y-1 text-slate-300">
          <div>• Maritime Risks Evaluated: <span className="font-mono font-bold text-rose-400">9</span></div>
          <div>• Airspace Risks Evaluated: <span className="font-mono font-bold text-amber-400">6</span></div>
        </div>
      </div>
    </div>
  );
}

function SecureFeaturesCard() {
  return (
    <div className="border border-slate-800 bg-[#0c131d] rounded-xl p-4 space-y-3">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
        <Lock className="h-4 w-4 text-emerald-500" /> Implemented Security Features [cite: 10]
      </h3>
      <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-slate-400">
        <div className="bg-slate-950 p-2 rounded border border-slate-800/60 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> End-to-End Encryption [cite: 11]
        </div>
        <div className="bg-slate-950 p-2 rounded border border-slate-800/60 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Multi-Level Access [cite: 13]
        </div>
        <div className="bg-slate-950 p-2 rounded border border-slate-800/60 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Classified Handling [cite: 15]
        </div>
        <div className="bg-slate-950 p-2 rounded border border-slate-800/60 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Secure Storage Suite [cite: 12]
        </div>
      </div>
    </div>
  );
}
