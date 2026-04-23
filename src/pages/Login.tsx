import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [step, setStep] = useState<'login' | 'verify'>('login');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('verify');
  };

  const handleVerify = () => {
    // Simulate successful verification
    navigate('/');
  };

  return (
    <div className="flex flex-col p-6 min-h-[80vh] animate-in fade-in duration-500">
      {step === 'login' ? (
        <div className="mt-12">
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20">
              <ShieldCheck size={40} />
            </div>
          </div>
          <h1 className="text-2xl font-black text-center text-slate-900">환영합니다!</h1>
          <p className="mt-2 text-center text-slate-500 font-medium text-sm">
            데이터 기반 영양제 비교 서비스를 시작하세요.
          </p>

          <form onSubmit={handleLogin} className="mt-10 space-y-4">
            <div className="space-y-1">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">Email</label>
              <div className="relative">
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full h-12 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:outline-none transition-all font-medium"
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">Password</label>
              <div className="relative">
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full h-12 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:outline-none transition-all font-medium"
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              </div>
            </div>

            <button className="w-full mt-6 py-4 bg-primary text-white rounded-xl font-black flex items-center justify-center gap-2 shadow-lg shadow-primary/10 active:scale-95 transition-all">
              로그인 <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <span className="text-sm text-slate-400 font-medium">계정이 없으신가요?</span>
            <button className="ml-2 text-sm font-black text-primary">회원가입</button>
          </div>
        </div>
      ) : (
        <div className="mt-12 text-center animate-in slide-in-from-right-4 duration-300">
          <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center text-white mx-auto mb-8 shadow-xl shadow-success/20">
            <Check size={40} />
          </div>
          <h1 className="text-2xl font-black text-slate-900">Zero Marketing Verification</h1>
          <p className="mt-4 text-slate-500 font-medium text-sm leading-relaxed">
            Super-Calc는 객관적인 데이터 보존을 위해<br />
            마케팅 목적의 광고 수신 동의를 받지 않습니다.
          </p>
          
          <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100 text-left">
            <h3 className="text-sm font-black text-slate-800 mb-4">서비스 이용 원칙</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center text-success shrink-0 mt-0.5">
                  <Check size={12} strokeWidth={4} />
                </div>
                <p className="text-xs text-slate-600 font-medium">영리적 목적의 유료 광고를 일절 포함하지 않습니다.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center text-success shrink-0 mt-0.5">
                  <Check size={12} strokeWidth={4} />
                </div>
                <p className="text-xs text-slate-600 font-medium">사용자의 개인정보를 광고 목적으로 제3자에게 제공하지 않습니다.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center text-success shrink-0 mt-0.5">
                  <Check size={12} strokeWidth={4} />
                </div>
                <p className="text-xs text-slate-600 font-medium">객관적인 식약처 및 공인 데이터만을 기반으로 비교합니다.</p>
              </li>
            </ul>
          </div>

          <button 
            onClick={handleVerify}
            className="w-full mt-10 py-4 bg-slate-900 text-white rounded-xl font-black flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
          >
            확인 및 시작하기
          </button>
        </div>
      )}
    </div>
  );
};

export default Login;
