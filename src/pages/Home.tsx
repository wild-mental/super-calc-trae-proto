import React, { useState, useRef, useEffect } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSearchStore } from '../store/useSearchStore';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, suggestions } = useSearchStore();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const quickSearchChips = ['NMN', '오메가3', '비타민D', '유산균', '루테인'];

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    navigate(`/search?q=${encodeURIComponent(suggestion)}`);
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col gap-8 p-6 animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="mt-8 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">
          영양제의 <span className="text-primary">진짜 가격</span>을<br />
          지금 바로 확인하세요.
        </h1>
        <p className="mt-4 text-slate-500 font-medium">
          광고 없는 객관적 데이터와<br />
          식약처 승인 정보를 한눈에 비교합니다.
        </p>
      </section>

      {/* Search Section */}
      <section className="relative" ref={containerRef}>
        <form onSubmit={handleSearch} className="relative">
          <div className="relative group">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="제품명 또는 성분명을 입력하세요"
              className="w-full h-14 pl-12 pr-4 bg-white border-2 border-slate-200 rounded-2xl focus:border-primary focus:outline-none transition-all text-lg font-medium shadow-sm group-hover:border-slate-300"
            />
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={24} />
          </div>

          {/* Autocomplete Dropdown */}
          {showSuggestions && (searchQuery.length > 0) && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in slide-in-from-top-2 duration-200">
              <div className="py-2">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full px-4 py-3 text-left hover:bg-slate-50 flex items-center gap-3 transition-colors"
                  >
                    <SearchIcon size={16} className="text-slate-400" />
                    <span className="text-slate-700">
                      {suggestion.split(new RegExp(`(${searchQuery})`, 'gi')).map((part, i) => 
                        part.toLowerCase() === searchQuery.toLowerCase() ? (
                          <span key={i} className="text-primary font-bold">{part}</span>
                        ) : part
                      )}
                    </span>
                  </button>
                ))}
              </div>
              
              {/* Unregistered CTA */}
              <button 
                className="w-full p-4 bg-slate-50 border-t border-slate-100 text-center hover:bg-slate-100 transition-colors"
                onClick={() => {
                  // Handle product registration request
                  alert('제품 등록 요청 페이지로 이동합니다.');
                }}
              >
                <span className="text-sm font-semibold text-slate-600">
                  {searchQuery} 성분이 없나요? <span className="text-primary underline decoration-2 underline-offset-4 ml-1">[제품 등록 요청하기]</span>
                </span>
              </button>
            </div>
          )}
        </form>

        {/* Quick Search Chips */}
        <div className="mt-4 flex flex-wrap gap-2">
          {quickSearchChips.map((chip) => (
            <button
              key={chip}
              onClick={() => handleSuggestionClick(chip)}
              className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-bold text-slate-600 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all shadow-sm"
            >
              #{chip}
            </button>
          ))}
        </div>
      </section>

      {/* Trust Badges Section (Optional but fits the theme) */}
      <section className="mt-auto pt-12 grid grid-cols-2 gap-4 opacity-50">
        <div className="flex flex-col items-center p-4 rounded-xl border border-dashed border-slate-300">
          <span className="text-2xl mb-1">⚖️</span>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Objective Data</span>
        </div>
        <div className="flex flex-col items-center p-4 rounded-xl border border-dashed border-slate-300">
          <span className="text-2xl mb-1">🛡️</span>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">FDA Verified</span>
        </div>
      </section>
    </div>
  );
};

export default Home;
