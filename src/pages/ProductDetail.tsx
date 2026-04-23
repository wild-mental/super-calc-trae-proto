import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  BookOpen
} from 'lucide-react';
import { useSearchStore } from '../store/useSearchStore';
import { formatCurrency } from '../utils/format';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { dummyProducts } = useSearchStore();
  const product = dummyProducts.find(p => p.id === id);
  
  const [expandedSection, setExpandedSection] = useState<string | null>('evidence');

  if (!product) {
    return (
      <div className="p-10 text-center">
        <p>제품을 찾을 수 없습니다.</p>
        <button onClick={() => navigate('/')} className="mt-4 text-primary font-bold">홈으로 이동</button>
      </div>
    );
  }

  const statusConfig = {
    APPROVED: {
      label: '인정',
      icon: <CheckCircle2 size={20} />,
      bgColor: 'bg-success',
      textColor: 'text-white',
      badgeColor: 'bg-success/10 text-success',
      description: '식약처에서 기능성과 안전성을 공식 인정한 원료입니다.'
    },
    CAUTION: {
      label: '주의',
      icon: <AlertTriangle size={20} />,
      bgColor: 'bg-warning',
      textColor: 'text-white',
      badgeColor: 'bg-warning/10 text-warning',
      description: '섭취량 및 대상에 따라 주의가 필요한 성분이 포함되어 있습니다.'
    },
    NOT_APPROVED: {
      label: '미인정',
      icon: <XCircle size={20} />,
      bgColor: 'bg-destructive',
      textColor: 'text-white',
      badgeColor: 'bg-destructive/10 text-destructive',
      description: '식약처에서 건강기능식품으로 인정하지 않은 성분입니다.'
    },
    UNREGISTERED: {
      label: '식약처 미등재 원료',
      icon: <HelpCircle size={20} />,
      bgColor: 'bg-muted',
      textColor: 'text-white',
      badgeColor: 'bg-slate-100 text-slate-500',
      description: '현재 국내 식약처 데이터베이스에 등록되지 않은 원료입니다.'
    }
  };

  const currentStatus = statusConfig[product.approvalStatus];

  return (
    <div className="flex flex-col bg-white animate-in slide-in-from-right-4 duration-500">
      {/* Header Navigation */}
      <div className="sticky top-[57px] z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-slate-600">
          <ChevronLeft size={24} />
        </button>
        <span className="ml-2 font-bold text-slate-800 truncate">{product.name}</span>
      </div>

      {/* Product Image */}
      <div className="w-full aspect-square bg-slate-50">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info Section */}
      <div className="p-6 border-b border-slate-100">
        <span className="text-xs font-black text-primary uppercase tracking-widest">{product.brand}</span>
        <h1 className="mt-1 text-2xl font-black text-slate-900 leading-tight">{product.name}</h1>
        
        {/* Price Section */}
        <div className="mt-6 p-5 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-bold text-slate-500">1일 권장 섭취가</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-primary tracking-tighter">
                {formatCurrency(product.dailyCost)}
              </span>
              <span className="text-sm font-bold text-slate-400">/ 1일</span>
            </div>
          </div>
          <div className="mt-2 flex justify-between items-center text-sm font-medium">
            <span className="text-slate-400">현재 최저가 (실지불가)</span>
            <span className="text-slate-800">{formatCurrency(product.price)}</span>
          </div>
          
          <button className="w-full mt-6 py-4 bg-primary text-white rounded-xl font-black text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-all">
            최저가 구매하러 가기 <ExternalLink size={20} />
          </button>
        </div>
      </div>

      {/* Badge Verification Section (Highly Important) */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-2 mb-4">
          <div className={`p-2 rounded-lg ${currentStatus.bgColor} ${currentStatus.textColor}`}>
            {currentStatus.icon}
          </div>
          <h2 className="text-lg font-black text-slate-900">식약처 인증 상태</h2>
        </div>

        <div className={`p-4 rounded-xl ${currentStatus.badgeColor} border border-current/10 mb-4`}>
          <div className="flex items-center gap-2">
            <span className="text-lg font-black">{currentStatus.label}</span>
          </div>
          <p className="mt-1 text-xs font-bold leading-relaxed">
            {currentStatus.description}
          </p>
        </div>

        {/* Evidence Accordion */}
        <div className="border border-slate-100 rounded-xl overflow-hidden">
          <button 
            onClick={() => setExpandedSection(expandedSection === 'evidence' ? null : 'evidence')}
            className="w-full px-4 py-4 flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
          >
            <span className="font-bold text-slate-800">검증 근거 및 사유</span>
            {expandedSection === 'evidence' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          
          {expandedSection === 'evidence' && (
            <div className="px-4 pb-4 animate-in slide-in-from-top-2 duration-300">
              <div className="bg-slate-50 p-4 rounded-lg space-y-3">
                <div className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-600 leading-relaxed">
                    본 제품의 주성분인 <span className="font-bold text-slate-800">NMN(Nicotinamide Mononucleotide)</span>은 현재 국내 식약처에서 건강기능식품 개별인정형 원료로 심사 중에 있습니다.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-600 leading-relaxed">
                    최근 3년간 발표된 12건의 인체적용시험 결과, 노화 방지 및 에너지 대사 개선에 유의미한 효과가 보고되었습니다.
                  </p>
                </div>
                
                <button className="mt-2 w-full py-2 flex items-center justify-center gap-2 text-[11px] font-bold text-primary border border-primary/20 rounded-lg hover:bg-primary/5 transition-colors">
                  <BookOpen size={14} /> [출처 확인: 식약처 식품안전나라]
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Ingredient Table */}
      <div className="p-6">
        <h2 className="text-lg font-black text-slate-900 mb-4">전성분 정보</h2>
        <div className="border border-slate-100 rounded-xl overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 py-3 font-black text-slate-500">성분명</th>
                <th className="px-4 py-3 font-black text-slate-500">함량/상태</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {product.ingredients.map((ing, index) => (
                <tr key={index}>
                  <td className="px-4 py-3 font-bold text-slate-800">{ing}</td>
                  <td className="px-4 py-3">
                    <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded font-bold text-[10px]">확인됨</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-6 p-4 bg-slate-50 rounded-xl flex items-start gap-3 border border-slate-100">
          <HelpCircle size={18} className="text-slate-400 mt-0.5" />
          <div className="flex-1">
            <p className="text-[11px] font-bold text-slate-500 leading-tight">
              데이터 오류를 발견하셨나요? 객관적인 데이터 관리를 위해 여러분의 제보를 기다립니다.
            </p>
            <button className="mt-2 text-[11px] font-black text-primary underline underline-offset-4">
              데이터 오류 신고하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
