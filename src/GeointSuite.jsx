import {
  Shield,
  Globe,
  Map,
  Eye,
  Anchor,
  Wind,
  ShieldAlert,
  Activity,
  FileText,
  Share2,
  Settings,
  MessageSquare,
  Users,
  Search,
  Maximize2,
  Layers,
  Filter,
  Radio,
  HardDrive,
  Compass,
  AlertTriangle,
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, YAxis, XAxis } from 'recharts';

export default function GeointSuite() {
  const threatData = [
    { name: 'Maritime', value: 9, color: '#3b82f6' },
    { name: 'Airspace', value: 6, color: '#a855f7' },
    { name: 'Land', value: 5, color: '#10b981' },
    { name: 'Cyber', value: 2, color: '#f59e0b' },
    { name: 'Other', value: 1, color: '#6b7280' },
  ];

  const borderTrend = [
    { name: '00:00', movements: 12 },
    { name: '04:00', movements: 18 },
    { name: '08:00', movements: 27 },
    { name: '12:00', movements: 21 },
    { name: '16:00', movements: 27 },
  ];

  return (
    <div className="min-h-screen bg-[#080d16] text-[#e2e8f0] font-sans antialiased text-xs p-3 grid grid-cols-12 gap-3 selection:bg-blue-500 selection:text-white">
      <aside className="col-span-12 lg:col-span-1 bg-[#0c1424] border border-[#1e293b] rounded p-3 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-6 px-1">
            <Shield className="w-5 h-5 text-blue-500 animate-pulse" />
            <div className="font-bold tracking-wider uppercase text-[10px] text-blue-400">GEOINT CMD</div>
          </div>
          <nav className="space-y-1">
            {[
              { icon: Activity, label: 'Dashboard', active: true },
              { icon: Map, label: 'Map' },
              { icon: Eye, label: 'Surveillance' },
              { icon: Anchor, label: 'Maritime' },
              { icon: Wind, label: 'Airspace' },
              { icon: ShieldAlert, label: 'Border Intel' },
              { icon: HardDrive, label: 'Infrastructure' },
              { icon: AlertTriangle, label: 'Threat Intel' },
              { icon: FileText, label: 'Reports' },
              { icon: Share2, label: 'Intel Sharing' },
            ].map((item, idx) => (
              <button
                key={idx}
                className={`w-full flex flex-col items-center justify-center p-2 rounded transition-colors group ${
                  item.active ? 'bg-blue-950/40 text-blue-400 border-l-2 border-blue-500' : 'text-slate-400 hover:bg-[#131f35] hover:text-slate-200'
                }`}
              >
                <item.icon className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[9px] tracking-tight">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <button className="w-full flex flex-col items-center justify-center p-2 text-slate-400 hover:bg-[#131f35] rounded">
          <Settings className="w-4 h-4 mb-1" />
          <span className="text-[9px]">Settings</span>
        </button>
      </aside>

      <main className="col-span-12 lg:col-span-11 grid grid-cols-12 gap-3">
        <header className="col-span-12 bg-[#0c1424] border border-[#1e293b] rounded p-3 flex flex-wrap justify-between items-center gap-3">
          <div>
            <h1 className="text-sm font-bold tracking-widest text-slate-100 uppercase">NATIONAL SECURITY & DEFENSE GEOINT SUITE</h1>
            <p className="text-[10px] text-slate-400 font-mono">SYSTEM STATUS: <span className="text-emerald-400">SECURE // ENCRYPTED NODE</span></p>
          </div>
          <div className="flex items-center gap-4 bg-[#090f1a] px-3 py-1.5 rounded border border-[#1a2638] font-mono">
            <div className="flex items-center gap-2 border-r border-slate-700 pr-3">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <input type="text" placeholder="Search location, asset, mission..." className="bg-transparent border-none text-slate-200 focus:outline-none w-48 text-[11px]" />
            </div>
            <div className="text-slate-300 text-[11px]">18:42:31 UTC</div>
            <div className="text-[10px] bg-blue-950 text-blue-400 border border-blue-800 px-2 py-0.5 rounded uppercase font-bold">COL. J. Anderson</div>
          </div>
        </header>

        <section className="col-span-12 xl:col-span-8 bg-[#0c1424] border border-[#1e293b] rounded p-3 flex flex-col justify-between min-h-[380px]">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
              <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">1</span>
              Global Layout Overview
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-[10px] font-mono text-slate-500">Lat: 34.0522° N | Lon: 118.2437° W</span>
              <Maximize2 className="w-3.5 h-3.5 cursor-pointer hover:text-slate-200" />
            </div>
          </div>
          <div className="relative flex-grow bg-[#090f1a] rounded border border-[#162235] overflow-hidden flex items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(15,23,42,0.35),transparent_85%)]">
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center mix-blend-luminosity"></div>
            <div className="absolute w-48 h-48 border border-blue-500/10 rounded-full animate-ping pointer-events-none"></div>
            <div className="absolute w-72 h-72 border border-blue-500/5 rounded-full pointer-events-none"></div>
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur border border-red-500/40 px-2 py-1 rounded text-red-400 font-mono text-[10px]">
              ⚠️ HIGH-SPEED VESSEL BREACH [ZONE 14]
            </div>
            <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur border border-blue-500/40 px-2 py-1 rounded text-blue-400 font-mono text-[10px]">
              📡 LIVE SATELLITE: MAXAR-04 DATA FEED ACTIVE
            </div>
            <Compass className="w-12 h-12 text-blue-500/20 absolute right-6 top-6 animate-spin" />
          </div>
          <div className="grid grid-cols-6 gap-2 mt-2 pt-2 border-t border-[#1e293b] text-[10px] font-mono text-slate-400">
            <div className="bg-[#111927] p-1.5 rounded border border-blue-900/40"><span className="text-blue-400">● SAT FEED</span> LIVE // MAXAR</div>
            <div className="bg-[#111927] p-1.5 rounded border border-purple-900/40"><span className="text-purple-400">● DRONE ALPHA</span> INTEL-A1</div>
            <div className="bg-[#111927] p-1.5 rounded border border-emerald-900/40"><span className="text-emerald-400">● RADAR NORTH</span> SWEEPING</div>
            <div className="bg-[#111927] p-1.5 rounded border border-slate-800"><span className="text-slate-400">● AIS MARITIME</span> CONGESTED</div>
            <div className="bg-[#111927] p-1.5 rounded border border-red-900/40"><span className="text-red-400">● ADS-B AIR</span> TRACKING</div>
            <div className="bg-[#111927] p-1.5 rounded border border-amber-900/40"><span className="text-amber-400">● THERMAL</span> BORDER</div>
          </div>
        </section>

        <section className="col-span-12 xl:col-span-4 bg-[#0c1424] border border-[#1e293b] rounded p-3 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
              <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
                <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">2</span>
                Map Interface - Tactical View
              </div>
              <Layers className="w-3.5 h-3.5 text-slate-400 cursor-pointer" />
            </div>
            <div className="grid grid-cols-2 gap-2 mb-2 bg-[#090f1a] p-2 rounded border border-[#162235] text-[10px]">
              <div className="space-y-1">
                <label className="flex items-center gap-1.5 text-slate-300"><input type="checkbox" defaultChecked className="accent-blue-500" /> Units Tracking</label>
                <label className="flex items-center gap-1.5 text-slate-300"><input type="checkbox" defaultChecked className="accent-blue-500" /> Threat Corridors</label>
              </div>
              <div className="space-y-1">
                <label className="flex items-center gap-1.5 text-slate-300"><input type="checkbox" defaultChecked className="accent-blue-500" /> Weather Overlay</label>
                <label className="flex items-center gap-1.5 text-slate-300"><input type="checkbox" className="accent-blue-500" /> Airspace Boundaries</label>
              </div>
            </div>
            <div className="bg-[#111927] border border-[#1e293b] rounded p-2.5 font-mono space-y-1.5">
              <div className="text-blue-400 font-bold border-b border-slate-800 pb-1 text-[11px] flex justify-between">
                <span>ASSET INFO: VESSEL-7421</span>
                <span className="text-amber-400 text-[10px]">★ TARGET</span>
              </div>
              <div className="grid grid-cols-2 gap-x-2 text-[10px] text-slate-300">
                <div>Type: <span className="text-white">Cargo / Commercial</span></div>
                <div>Speed: <span className="text-white">18.7 kts</span></div>
                <div>Flag: <span className="text-white">Unknown</span></div>
                <div>Course: <span className="text-white">245° WSW</span></div>
              </div>
              <div className="bg-red-950/40 border border-red-900/60 rounded p-1 text-[10px] text-red-300 flex items-center gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                STATUS: Under Active Surveillance / Intercept Path
              </div>
            </div>
          </div>
          <div className="bg-[#090f1a] border border-[#1a2638] p-2 rounded mt-2">
            <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">GEOINT Core Integration</div>
            <div className="text-slate-500 leading-normal text-[10px]">
              Accessing deep satellite constellations via commercial partners [Maxar, Planet Labs, Airbus] with synthetic aperture radar (SAR) workflows.
            </div>
          </div>
        </section>

        <section className="col-span-12 xl:col-span-4 bg-[#0c1424] border border-[#1e293b] rounded p-3">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
              <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">3</span>
              Surveillance Monitoring
            </div>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-950 border border-red-800 text-red-400 font-mono">4 ACTIVE FEEDS</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { title: 'SAT-1 / Sector A1', status: 'LIVE', type: 'EO Imagery' },
              { title: 'Drone Alpha 1', status: 'LIVE', type: 'ISR Payload' },
              { title: 'Thermal - North', status: 'LIVE', type: 'Infrared FLIR' },
              { title: 'Radar - Coastal', status: 'STBY', type: 'S-Band Scan' },
            ].map((feed, i) => (
              <div key={i} className="bg-[#090f1a] border border-[#162235] p-2 rounded flex flex-col justify-between h-20 relative overflow-hidden group hover:border-slate-500 transition-colors">
                <div className="flex justify-between items-center z-10">
                  <span className="font-mono text-slate-300 text-[10px]">{feed.title}</span>
                  <span className={`text-[8px] font-bold px-1 rounded ${feed.status === 'LIVE' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'}`}>{feed.status}</span>
                </div>
                <div className="text-[9px] text-slate-500 font-mono z-10">{feed.type}</div>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-transparent to-transparent opacity-40 group-hover:from-emerald-500"></div>
              </div>
            ))}
          </div>
        </section>

        <section className="col-span-12 xl:col-span-4 bg-[#0c1424] border border-[#1e293b] rounded p-3">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
              <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">4</span>
              Maritime Domain Awareness
            </div>
            <Anchor className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="space-y-1.5 overflow-y-auto max-h-[175px] pr-1">
            {[
              { id: 'VESSEL-7421', type: 'Cargo Ship', status: 'Suspicious', alert: true },
              { id: 'VESSEL-5390', type: 'Fishing Fleet', status: 'Neutral', alert: false },
              { id: 'VESSEL-2217', type: 'Naval Patrol', status: 'Friendly', alert: false },
              { id: 'VESSEL-9182', type: 'Cargo Ship', status: 'Neutral', alert: false },
            ].map((vessel, idx) => (
              <div key={idx} className={`p-2 rounded border flex justify-between items-center font-mono ${vessel.alert ? 'bg-red-950/30 border-red-900/60' : 'bg-[#090f1a] border-[#162235]'}`}>
                <div>
                  <div className="font-bold text-slate-200 text-[10px]">{vessel.id}</div>
                  <div className="text-[9px] text-slate-400">{vessel.type}</div>
                </div>
                <div className="text-right">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-bold ${
                    vessel.status === 'Suspicious'
                      ? 'bg-red-900/50 text-red-400'
                      : vessel.status === 'Friendly'
                      ? 'bg-blue-900/50 text-blue-400'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {vessel.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="col-span-12 xl:col-span-4 bg-[#0c1424] border border-[#1e293b] rounded p-3">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
              <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">5</span>
              Airspace Monitoring
            </div>
            <Wind className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="space-y-1.5 font-mono text-[10px]">
            <div className="p-2 bg-[#090f1a] border border-[#162235] rounded flex justify-between items-center border-l-2 border-l-purple-500">
              <div>
                <span className="font-bold text-slate-200 block">AFR204 (Boeing 777)</span>
                <span className="text-slate-400 text-[9px]">ALT: FL350 | SPD: 482 kts</span>
              </div>
              <span className="text-emerald-400 bg-emerald-950/40 border border-emerald-900 px-1 rounded text-[9px]">SQUAWK 7102</span>
            </div>
            <div className="p-2 bg-red-950/20 border border-red-950 rounded flex justify-between items-center border-l-2 border-l-red-500">
              <div>
                <span className="font-bold text-red-400 block">UAV-091 (Unidentified Drone)</span>
                <span className="text-slate-400 text-[9px]">ALT: 1200 ft | SPD: 85 kts</span>
              </div>
              <span className="text-red-400 bg-red-950/80 border border-red-800 px-1 rounded text-[9px]">NO SQUAWK</span>
            </div>
            <div className="p-2 bg-[#090f1a] border border-[#162235] rounded flex justify-between items-center border-l-2 border-l-purple-500">
              <div>
                <span className="font-bold text-slate-200 block">RCH557 (C-17 Globemaster)</span>
                <span className="text-slate-400 text-[9px]">ALT: FL280 | SPD: 410 kts</span>
              </div>
              <span className="text-blue-400 bg-blue-950/40 border border-blue-900 px-1 rounded text-[9px]">MILITARY</span>
            </div>
          </div>
        </section>

        <section className="col-span-12 xl:col-span-6 bg-[#0c1424] border border-[#1e293b] rounded p-3">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
              <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">6</span>
              Border Intelligence System
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Sector: Northern Border Zone</span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-5 space-y-2 font-mono text-[10px]">
              <div className="bg-[#090f1a] p-2 rounded border border-[#162235]">
                <div className="text-slate-400 text-[9px]">Crossing Attempts (Today)</div>
                <div className="text-lg font-bold text-amber-500">14</div>
              </div>
              <div className="bg-[#090f1a] p-2 rounded border border-[#162235]">
                <div className="text-slate-400 text-[9px]">Detected Movements</div>
                <div className="text-lg font-bold text-red-500">27</div>
              </div>
              <div className="bg-[#090f1a] p-2 rounded border border-[#162235]">
                <div className="text-slate-400 text-[9px]">Active Sensor Nodes</div>
                <div className="text-lg font-bold text-emerald-500">12 / 12</div>
              </div>
            </div>
            <div className="col-span-7 h-36 bg-[#090f1a] rounded border border-[#162235] p-2 flex flex-col justify-between">
              <span className="text-[9px] font-mono text-slate-400">Activity Telemetry / Time Distribution</span>
              <div className="w-full h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={borderTrend}>
                    <XAxis dataKey="name" stroke="#475569" fontSize={8} tickLine={false} />
                    <YAxis stroke="#475569" fontSize={8} tickLine={false} />
                    <Line type="monotone" dataKey="movements" stroke="#f59e0b" strokeWidth={2} dot={{ r: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        <section className="col-span-12 xl:col-span-6 bg-[#0c1424] border border-[#1e293b] rounded p-3">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
              <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">7</span>
              Critical Infrastructure Protection
            </div>
            <Filter className="w-3.5 h-3.5 text-slate-400 cursor-pointer" />
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
            {[
              { asset: 'Power Plant Alpha', region: 'Grid Sector 4', status: 'Operational', color: 'text-emerald-400' },
              { asset: 'Oil Refinery Bravo', region: 'Coastal Terminal', status: 'High Risk Alert', color: 'text-red-400' },
              { asset: 'Port Charlie Strategic Dock', region: 'Maritime Hub', status: 'Operational', color: 'text-emerald-400' },
              { asset: 'Telecom Tower Delta', region: 'High Ground Ridge', status: 'Under Maintenance', color: 'text-amber-400' },
            ].map((infra, idx) => (
              <div key={idx} className="bg-[#090f1a] border border-[#162235] p-2 rounded flex flex-col justify-between h-14">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-200 truncate">{infra.asset}</span>
                </div>
                <div className="flex justify-between text-[9px] mt-1 border-t border-slate-900 pt-1">
                  <span className="text-slate-500">{infra.region}</span>
                  <span className={`font-bold ${infra.color}`}>{infra.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="col-span-12 xl:col-span-4 bg-[#0c1424] border border-[#1e293b] rounded p-3">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
              <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">8</span>
              Threat Intelligence Dashboard
            </div>
            <span className="text-red-500 font-bold bg-red-950/40 px-1.5 py-0.5 rounded border border-red-900 text-[10px] tracking-wider font-mono">LEVEL: SEVERE</span>
          </div>
          <div className="flex gap-3 items-center">
            <div className="w-24 h-24 flex-shrink-0 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={threatData} innerRadius={30} outerRadius={42} paddingAngle={2} dataKey="value">
                    {threatData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center font-mono">
                <span className="text-sm font-bold text-white">23</span>
                <span className="text-[7px] uppercase text-slate-400">Threats</span>
              </div>
            </div>
            <div className="flex-grow space-y-1 text-[10px] font-mono">
              <div className="text-slate-400 border-b border-slate-800 pb-1 mb-1 font-bold text-[9px] uppercase tracking-wider">Vectors Distribution</div>
              {threatData.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                    <span className="text-slate-300">{item.name}</span>
                  </div>
                  <span className="text-slate-400 font-bold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="col-span-12 xl:col-span-4 bg-[#0c1424] border border-[#1e293b] rounded p-3">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
              <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">9</span>
              Intelligence Reports
            </div>
            <button className="text-[10px] text-blue-400 hover:underline font-mono">+ CREATE REPORT</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-[10px] whitespace-nowrap">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 bg-[#090f1a]">
                  <th className="p-1">Title</th>
                  <th className="p-1">Type</th>
                  <th className="p-1 text-center">Classification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {[
                  { title: 'Maritime Threat Assessment', type: 'Maritime', cls: 'SECRET', color: 'text-amber-400' },
                  { title: 'Border Incursion Vector Data', type: 'Border', cls: 'SECRET', color: 'text-amber-400' },
                  { title: 'Airspace Anomaly Analysis', type: 'Airspace', cls: 'SECRET', color: 'text-amber-400' },
                  { title: 'Critical Infra Risk Audit', type: 'Infra', cls: 'TOP SECRET', color: 'text-red-500 animate-pulse font-bold' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#111927] transition-colors cursor-pointer">
                    <td className="p-1 font-sans text-slate-200 max-w-[140px] truncate">{row.title}</td>
                    <td className="p-1 text-slate-400">{row.type}</td>
                    <td className={`p-1 text-center text-[9px] ${row.color}`}>{row.cls}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="col-span-12 xl:col-span-4 bg-[#0c1424] border border-[#1e293b] rounded p-3 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-[#1e293b] pb-2 mb-2">
              <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
                <span className="bg-blue-600 text-white w-4 h-4 inline-flex items-center justify-center text-[9px] rounded-sm mr-1">10</span>
                Secure Intelligence Sharing
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[9px]">
                <Radio className="w-3 h-3 text-emerald-400 animate-pulse" /> NETWORK ENCRYPTED
              </div>
            </div>
            <div className="space-y-1.5 font-mono max-h-[90px] overflow-y-auto mb-2 pr-1 text-[10px]">
              <div className="text-slate-400 bg-[#111927] p-1.5 rounded border border-slate-800">
                <span className="text-blue-400 font-bold">@COL_ANDERSON:</span> Suspicious vessel detected in Zone 14. Requesting satellite verification.
              </div>
              <div className="text-slate-400 bg-[#111927] p-1.5 rounded border border-slate-800">
                <span className="text-purple-400 font-bold">@INTEL_ANALYST_07:</span> Cross-referencing data arrays with Maxar Daily Monitoring suite. Standby...
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-[#090f1a] border border-[#1a2638] rounded p-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-slate-500 ml-1" />
            <input type="text" placeholder="Transmit secure command or update..." className="bg-transparent text-[10px] text-slate-200 focus:outline-none flex-grow border-none placeholder-slate-600 font-mono" />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-0.5 rounded-sm font-sans font-bold text-[9px] tracking-wide transition-colors">SEND</button>
          </div>
        </section>
      </main>
    </div>
  );
}
