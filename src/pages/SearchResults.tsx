import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Info, ExternalLink, ChevronRight, AlertCircle } from 'lucide-react';
import { useSearchStore } from '../store/useSearchStore';
import { formatCurrency } from '../utils/format';

const SearchResults: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const navigate = useNavigate();
  const { dummyProducts } = useSearchStore();

  const filteredProducts = dummyProducts.filter(p => 
    p.name.includes(query) || p.brand.includes(query) || p.ingredients.some(i => i.includes(query))
  );

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex flex-col animate-in slide-in-from-bottom-4 duration-500">
      {/* Summary Header */}
      <div className="bg-white px-6 py-4 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-900">
          <span className="text-primary">"{query}"</span> 검색 결과 · 총 {filteredProducts.length}건
        </h2>
      </div>

      {/* Fallback Warning Banner */}
      <div className="bg-amber-50 px-6 py-3 flex items-start gap-3 border-b border-amber-100">
        <Info size={18} className="text-amber-500 mt-0.5 shrink-0" />
        <p className="text-[12px] font-medium text-amber-800 leading-tight">
          쿠팡 가격은 [{today} 14:00] 기준입니다.<br />
          실시간 가격은 확인 중입니다.
        </p>
      </div>

      {/* Product List */}
      <div className="p-4 flex flex-col gap-4 bg-slate-50">
        {filteredProducts.map((product) => (
          <div 
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 active:scale-[0.98] transition-all cursor-pointer group"
          >
            <div className="flex gap-4">
              {/* Product Image */}
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <span className="text-[10px] font-bold text-muted uppercase tracking-wider">{product.brand}</span>
                  <h3 className="text-sm font-bold text-slate-800 line-clamp-1">{product.name}</h3>
                  <span className="text-[11px] text-slate-500 font-medium">1회 용량: {product.servingSize}</span>
                </div>

                {/* Visual Hierarchy: Daily Cost (CRITICAL) */}
                <div className="mt-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-black text-primary tracking-tight">
                      {formatCurrency(product.dailyCost)}
                    </span>
                    <span className="text-xs font-bold text-slate-400">/ 1일</span>
                  </div>
                  <div className="text-[11px] font-medium text-slate-400">
                    실지불가: {formatCurrency(product.price)}
                  </div>
                </div>
              </div>
            </div>

            {/* Badges Preview */}
            <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
              <div className="flex gap-2">
                {product.approvalStatus === 'APPROVED' && (
                  <span className="px-2 py-1 bg-success/10 text-success text-[10px] font-black rounded flex items-center gap-1">
                    ✅ 인정
                  </span>
                )}
                {product.approvalStatus === 'CAUTION' && (
                  <span className="px-2 py-1 bg-warning/10 text-warning text-[10px] font-black rounded flex items-center gap-1">
                    ⚠️ 주의
                  </span>
                )}
                {product.approvalStatus === 'NOT_APPROVED' && (
                  <span className="px-2 py-1 bg-destructive/10 text-destructive text-[10px] font-black rounded flex items-center gap-1">
                    ❌ 미인정
                  </span>
                )}
                {product.approvalStatus === 'UNREGISTERED' && (
                  <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-black rounded flex items-center gap-1">
                    ❓ 식약처 미등재
                  </span>
                )}
              </div>
              <button className="flex items-center gap-1 text-[11px] font-bold text-primary group-hover:gap-2 transition-all">
                상세정보 <ChevronRight size={14} />
              </button>
            </div>

            {/* Action Button */}
            <button 
              className="w-full mt-4 py-3 bg-primary text-white rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-blue-900 transition-colors shadow-md"
              onClick={(e) => {
                e.stopPropagation();
                // External link simulation
                window.open('https://www.coupang.com', '_blank');
              }}
            >
              최저가 구매 <ExternalLink size={16} />
            </button>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <div className="py-20 flex flex-col items-center text-center px-6">
            <AlertCircle size={48} className="text-slate-200 mb-4" />
            <p className="text-slate-400 font-bold">
              "{query}"에 대한 검색 결과가 없습니다.
            </p>
            <button 
              className="mt-6 text-primary font-bold underline underline-offset-4"
              onClick={() => navigate('/')}
            >
              다른 성분 검색하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
