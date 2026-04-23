import React, { useState } from 'react';
import { Menu, Search, X, Home as HomeIcon, User, Settings, CheckCircle2, AlertCircle, Info, Share2, Copy, Send } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useUIStore } from '../store/useUIStore';
import { BottomSheet, Modal } from './ui/Modal';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { 
    isRegistrationSheetOpen, 
    setRegistrationSheet,
    isErrorReportModalOpen,
    setErrorReportModal,
    toasts,
    addToast
  } = useUIStore();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const menuItems = [
    { name: 'Home', icon: <HomeIcon size={20} />, path: '/' },
    { name: 'Search', icon: <Search size={20} />, path: '/search' },
    { name: 'My Page', icon: <User size={20} />, path: '/login' },
    { name: 'Admin', icon: <Settings size={20} />, path: '/admin' },
  ];

  const handleShare = (method: 'kakao' | 'copy') => {
    if (method === 'copy') {
      navigator.clipboard.writeText(window.location.href);
      addToast('URL이 복사되었습니다.', 'success');
    } else {
      addToast('카카오톡 공유를 시작합니다.', 'info');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center">
      {/* Mobile Container */}
      <div className="w-full max-w-md bg-white min-h-screen flex flex-col shadow-xl relative overflow-hidden">
        
        {/* Header (Sticky) */}
        <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
            <span className="font-bold text-lg text-primary tracking-tight">Super-Calc</span>
          </Link>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/search')} className="text-slate-600">
              <Search size={24} />
            </button>
            <button onClick={toggleMenu} className="text-slate-600">
              <Menu size={24} />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-slate-50 border-t border-slate-200 p-6">
          <div className="flex justify-center gap-4 mb-6">
            <button 
              onClick={() => handleShare('kakao')}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="w-10 h-10 bg-[#FEE500] rounded-full flex items-center justify-center text-[#3c1e1e] group-active:scale-90 transition-transform">
                <Send size={20} fill="currentColor" />
              </div>
              <span className="text-[10px] font-bold text-slate-500">Kakao</span>
            </button>
            <button 
              onClick={() => handleShare('copy')}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 group-active:scale-90 transition-transform">
                <Copy size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-500">Copy URL</span>
            </button>
          </div>
          <p className="text-xs text-muted text-center font-medium">
            본 서비스는 의료적 진단/치료 목적이 아닙니다.
          </p>
          <div className="mt-4 text-[10px] text-muted text-center">
            © 2026 Super-Calc & Data Trust System. All rights reserved.
          </div>
        </footer>

        {/* Mobile Drawer Overlay */}
        {isMenuOpen && (
          <div 
            className="absolute inset-0 bg-black/50 z-[60] transition-opacity"
            onClick={toggleMenu}
          />
        )}

        {/* Mobile Drawer */}
        <div className={`absolute top-0 right-0 h-full w-64 bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <span className="font-bold text-slate-800">Menu</span>
            <button onClick={toggleMenu} className="text-slate-500">
              <X size={24} />
            </button>
          </div>
          <nav className="p-2">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={toggleMenu}
                className="flex items-center gap-3 p-3 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Toasts */}
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[200] flex flex-col gap-2 w-full max-w-[300px] pointer-events-none">
          {toasts.map((toast) => (
            <div 
              key={toast.id}
              className={`px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-in slide-in-from-bottom-4 duration-300 pointer-events-auto ${
                toast.type === 'success' ? 'bg-success text-white' : 
                toast.type === 'error' ? 'bg-destructive text-white' : 
                'bg-slate-800 text-white'
              }`}
            >
              {toast.type === 'success' && <CheckCircle2 size={18} />}
              {toast.type === 'error' && <AlertCircle size={18} />}
              {toast.type === 'info' && <Info size={18} />}
              <span className="text-sm font-bold">{toast.message}</span>
            </div>
          ))}
        </div>

        {/* Bottom Sheets & Modals */}
        <BottomSheet 
          isOpen={isRegistrationSheetOpen} 
          onClose={() => setRegistrationSheet(false)}
          title="찾으시는 성분이 아직 등록되지 않았어요"
        >
          <div className="space-y-6">
            <p className="text-sm text-slate-500 font-medium">
              요청하신 성분을 검토 후 데이터베이스에 추가하겠습니다.
            </p>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">성분명</label>
                <input 
                  type="text" 
                  defaultValue="NMN"
                  className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:outline-none transition-all font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">이메일 (선택)</label>
                <input 
                  type="email" 
                  placeholder="등록 완료 시 알려드려요"
                  className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:outline-none transition-all"
                />
              </div>
            </div>
            <button 
              onClick={() => {
                setRegistrationSheet(false);
                addToast('제품 등록 요청이 접수되었습니다.', 'success');
              }}
              className="w-full py-4 bg-primary text-white rounded-xl font-black text-lg shadow-lg shadow-primary/20"
            >
              제출하기
            </button>
          </div>
        </BottomSheet>

        <Modal
          isOpen={isErrorReportModalOpen}
          onClose={() => setErrorReportModal(false)}
          title="데이터 오류 신고"
        >
          <div className="space-y-4">
            <p className="text-xs text-slate-500 font-medium">
              잘못된 정보를 제보해주시면 검토 후 즉시 수정하겠습니다.
            </p>
            <textarea 
              rows={4}
              placeholder="오류 내용을 입력해주세요 (예: 가격 정보가 다름, 인증 상태 오류 등)"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:outline-none transition-all text-sm resize-none"
            />
            <button 
              onClick={() => {
                setErrorReportModal(false);
                addToast('오류 제보가 접수되었습니다. 감사합니다!', 'success');
              }}
              className="w-full py-3 bg-slate-900 text-white rounded-xl font-black text-sm"
            >
              제보하기
            </button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default Layout;
