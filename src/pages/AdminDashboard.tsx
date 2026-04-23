import React, { useState } from 'react';
import { 
  ClipboardList, 
  AlertCircle, 
  CheckCircle, 
  Trash2, 
  ExternalLink,
  ShieldCheck,
  Search
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'requests' | 'reports'>('requests');

  const mockRequests = [
    { id: 1, ingredient: 'TMG (Trimethylglycine)', email: 'founder@startup.com', date: '2026-04-23', status: 'pending' },
    { id: 2, ingredient: 'Pterostilbene', email: 'user@gmail.com', date: '2026-04-22', status: 'approved' },
    { id: 3, ingredient: 'Urolithin A', email: 'biohacker@lab.io', date: '2026-04-21', status: 'pending' },
  ];

  const mockReports = [
    { id: 1, product: 'NMN 퓨어 500', error: '가격 불일치 (45,000 -> 48,000)', date: '2026-04-23' },
    { id: 2, product: '울트라 NMN', error: '식약처 인증 상태 오기재', date: '2026-04-22' },
  ];

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen">
      <div className="bg-white px-6 py-6 border-b border-slate-200">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="text-primary" size={20} />
          <span className="text-xs font-black text-primary uppercase tracking-widest">Admin Control</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900">시스템 관리 대시보드</h1>
      </div>

      {/* Tabs */}
      <div className="flex px-4 pt-4 gap-2 bg-white border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'requests' ? 'border-primary text-primary' : 'border-transparent text-slate-400'}`}
        >
          등록 요청 <span className="ml-1 px-1.5 py-0.5 bg-slate-100 rounded text-[10px]">3</span>
        </button>
        <button 
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'reports' ? 'border-primary text-primary' : 'border-transparent text-slate-400'}`}
        >
          오류 제보 <span className="ml-1 px-1.5 py-0.5 bg-slate-100 rounded text-[10px]">2</span>
        </button>
      </div>

      <div className="p-4">
        {activeTab === 'requests' ? (
          <div className="space-y-3">
            {mockRequests.map((req) => (
              <div key={req.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900">{req.ingredient}</h3>
                    <p className="text-xs text-slate-500 mt-1">{req.email}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{req.date}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${req.status === 'pending' ? 'bg-amber-100 text-amber-600' : 'bg-success/10 text-success'}`}>
                    {req.status === 'pending' ? 'Pending' : 'Approved'}
                  </span>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-50 flex gap-2">
                  <button className="flex-1 py-2 bg-primary text-white text-xs font-bold rounded-lg hover:bg-blue-900 transition-colors">
                    승인 및 등록
                  </button>
                  <button className="px-3 py-2 border border-slate-200 text-slate-400 rounded-lg hover:bg-slate-50 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {mockReports.map((report) => (
              <div key={report.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-destructive/10 text-destructive rounded-lg">
                    <AlertCircle size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900">{report.product}</h3>
                    <p className="text-xs text-destructive font-medium mt-1">{report.error}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{report.date}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-50 flex gap-2">
                  <button className="flex-1 py-2 bg-slate-800 text-white text-xs font-bold rounded-lg hover:bg-slate-900 transition-colors">
                    데이터 수정
                  </button>
                  <button className="px-4 py-2 border border-slate-200 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-50 transition-colors">
                    해결 완료
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Admin Stats */}
      <div className="mt-auto p-6 bg-slate-900 text-white">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">System Overview</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800 p-4 rounded-xl">
            <span className="text-[10px] text-slate-400 font-bold">Total Products</span>
            <div className="text-xl font-black mt-1">1,284</div>
          </div>
          <div className="bg-slate-800 p-4 rounded-xl">
            <span className="text-[10px] text-slate-400 font-bold">Pending Tasks</span>
            <div className="text-xl font-black mt-1 text-amber-400">5</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
