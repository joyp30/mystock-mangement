import React from 'react';
import { Activity, Droplets, ThermometerSun, ShieldAlert, CheckCircle2, Search, Bell } from 'lucide-react';

const MOCK_PATIENTS = [
  {
    id: 'P-10023',
    name: 'Kim, Se-young',
    date: '2026-03-27 15:22',
    severity: 'Severe',
    lesionPercent: 12.5,
    temp: 36.8,
    moisture: 38.0,
    status: 'Needs Review',
  },
  {
    id: 'P-10022',
    name: 'Guest Patient 1',
    date: '2026-03-27 14:10',
    severity: 'Mild',
    lesionPercent: 2.1,
    temp: 36.4,
    moisture: 52.4,
    status: 'Cleared',
  },
  {
    id: 'P-10021',
    name: 'Guest Patient 2',
    date: '2026-03-26 10:45',
    severity: 'Moderate',
    lesionPercent: 5.8,
    temp: 36.6,
    moisture: 45.1,
    status: 'Monitoring',
  },
  {
    id: 'P-10020',
    name: 'Lee, Ji-hye',
    date: '2026-03-26 09:12',
    severity: 'Severe',
    lesionPercent: 18.2,
    temp: 37.1,
    moisture: 32.5,
    status: 'Needs Review',
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0A0E1A] text-[#F0F4FF] font-sans selection:bg-[#FFFF4D6D]">
      {/* Top Navigation */}
      <nav className="border-b border-[#2A3550] bg-[#1C2333]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFFF4D6D] to-[#FF7A91] flex items-center justify-center shadow-[0_4px_16px_rgba(255,77,109,0.3)]">
              <Activity className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Gen<span className="text-[#FFFF4D6D]">Derma</span> <span className="text-[#8090A8] font-normal">Admin</span></span>
          </div>
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8090A8]" />
              <input 
                type="text" 
                placeholder="환자 ID 검색..." 
                className="bg-[#0A0E1A] border border-[#2A3550] rounded-full pl-10 pr-4 py-2 text-sm text-[#F0F4FF] outline-none focus:border-[#FFFF4D6D] transition-colors w-64"
              />
            </div>
            <button className="relative p-2 text-[#8090A8] hover:text-[#F0F4FF] transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-2 w-2 h-2 bg-[#FFFF4D6D] rounded-full border border-[#1C2333]"></span>
            </button>
            <div className="w-9 h-9 border-2 border-[#2A3550] rounded-full bg-[#1C2333] flex items-center justify-center overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold mb-2">오늘의 병원 대시보드</h1>
          <p className="text-[#8090A8]">최근 24시간 동안 측정된 환자들의 AI 피부 분석 요약입니다.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <StatCard icon={<Activity />} label="Total Scans (Today)" value="12" />
          <StatCard icon={<ShieldAlert />} label="Avg. Lesion Area" value="6.4%" color="text-[#FFFF4D6D]" />
          <StatCard icon={<Droplets />} label="Avg. Moisture" value="42.5%" color="text-[#4D9EFF]" />
          <StatCard icon={<ThermometerSun />} label="Avg. Temperature" value="36.7°C" color="text-[#FFFFB347]" />
        </div>

        {/* Patient Table */}
        <div className="bg-[#1C2333] rounded-2xl border border-[#2A3550] overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-[#2A3550] flex items-center justify-between">
            <h2 className="text-xl font-semibold">최근 환자 AI 스캔 리포트</h2>
            <button className="text-sm text-[#8090A8] hover:text-[#F0F4FF] transition-colors flex items-center">
              View All <span className="ml-1">→</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0A0E1A]/50 text-[#8090A8] text-sm uppercase tracking-wider">
                  <th className="px-6 py-4 font-medium">Patient ID</th>
                  <th className="px-6 py-4 font-medium">Scan Time</th>
                  <th className="px-6 py-4 font-medium">Severity</th>
                  <th className="px-6 py-4 font-medium">Lesion %</th>
                  <th className="px-6 py-4 font-medium">Sensor Data</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A3550]">
                {MOCK_PATIENTS.map((p) => (
                  <tr key={p.id} className="hover:bg-[#2A3550]/20 transition-colors group cursor-pointer">
                    <td className="px-6 py-5">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-lg bg-[#2A3550] flex items-center justify-center mr-3">
                          <span className="text-xs font-bold text-[#8090A8]">{p.name.substring(0, 2)}</span>
                        </div>
                        <div>
                          <div className="font-medium text-[#F0F4FF]">{p.name}</div>
                          <div className="text-xs text-[#8090A8]">{p.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-[#8090A8]">{p.date}</td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                        p.severity === 'Severe' ? 'bg-[#FFFF4D6D]/15 text-[#FFFF4D6D]' :
                        p.severity === 'Moderate' ? 'bg-[#FFFFB347]/15 text-[#FFFFB347]' :
                        'bg-[#00E5A0]/15 text-[#00E5A0]'
                      }`}>
                        {p.severity.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center space-x-2">
                        <div className="w-full bg-[#2A3550] h-2 rounded-full overflow-hidden max-w-[80px]">
                          <div 
                            className="bg-[#FFFF4D6D] h-full rounded-full" 
                            style={{ width: `${Math.min(100, p.lesionPercent * 4)}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{p.lesionPercent}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex space-x-3 text-xs text-[#8090A8]">
                        <span className="flex items-center" title="Moisture">
                          <Droplets className="w-3 h-3 mr-1 text-[#4D9EFF]" /> {p.moisture}%
                        </span>
                        <span className="flex items-center" title="Temperature">
                          <ThermometerSun className="w-3 h-3 mr-1 text-[#FFFFB347]" /> {p.temp}°C
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      {p.status === 'Needs Review' ? (
                        <div className="flex items-center text-[#FFFFB347] text-sm font-medium">
                          <ShieldAlert className="w-4 h-4 mr-1.5" /> 리뷰 필요
                        </div>
                      ) : p.status === 'Cleared' ? (
                        <div className="flex items-center text-[#00E5A0] text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4 mr-1.5" /> 검토 완료
                        </div>
                      ) : (
                        <div className="flex items-center text-[#8090A8] text-sm font-medium">
                          <Activity className="w-4 h-4 mr-1.5" /> 모니터링
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, color = "text-white" }: { icon: React.ReactNode, label: string, value: string, color?: string }) {
  return (
    <div className="bg-[#1C2333] border border-[#2A3550] rounded-2xl p-6 shadow-lg hover:border-[#3A4560] transition-colors cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl bg-[#2A3550] ${color} group-hover:scale-110 transition-transform`}>
          {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
        </div>
      </div>
      <div>
        <div className={`text-4xl font-bold mb-1 tracking-tight ${color}`}>{value}</div>
        <div className="text-sm text-[#8090A8] font-medium">{label}</div>
      </div>
    </div>
  );
}
