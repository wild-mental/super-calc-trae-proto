import { create } from 'zustand';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  dailyCost: number;
  servingSize: string;
  imageUrl: string;
  approvalStatus: 'APPROVED' | 'CAUTION' | 'NOT_APPROVED' | 'UNREGISTERED';
  ingredients: string[];
  lastUpdated: string;
}

interface SearchState {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  suggestions: string[];
  dummyProducts: Product[];
}

export const useSearchStore = create<SearchState>((set) => ({
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  suggestions: ['NMN 500mg', 'NMN Nicotinamide', 'NMN Pure', 'NMN Complex'],
  dummyProducts: [
    {
      id: '1',
      name: 'NMN 퓨어 500',
      brand: '바이탈헬스',
      price: 45000,
      dailyCost: 1500,
      servingSize: '1캡슐',
      imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop',
      approvalStatus: 'APPROVED',
      ingredients: ['NMN 500mg', '비타민 B12'],
      lastUpdated: '2026-04-23 10:00',
    },
    {
      id: '2',
      name: 'NMN 니코틴아미드',
      brand: '헬스업',
      price: 32000,
      dailyCost: 1066,
      servingSize: '1정',
      imageUrl: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=200&h=200&fit=crop',
      approvalStatus: 'CAUTION',
      ingredients: ['NMN 250mg', '스테아린산마그네슘'],
      lastUpdated: '2026-04-23 09:00',
    },
    {
      id: '3',
      name: '울트라 NMN',
      brand: '맥스랩',
      price: 89000,
      dailyCost: 2966,
      servingSize: '2캡슐',
      imageUrl: 'https://images.unsplash.com/photo-1550572017-ed20bb7f71e5?w=200&h=200&fit=crop',
      approvalStatus: 'NOT_APPROVED',
      ingredients: ['NMN 1000mg'],
      lastUpdated: '2026-04-23 11:30',
    },
    {
      id: '4',
      name: '데일리 NMN',
      brand: '네이처웨이',
      price: 28000,
      dailyCost: 933,
      servingSize: '1캡슐',
      imageUrl: 'https://images.unsplash.com/photo-1626716493137-b67fe9501e76?w=200&h=200&fit=crop',
      approvalStatus: 'UNREGISTERED',
      ingredients: ['NMN 150mg'],
      lastUpdated: '2026-04-23 08:45',
    },
  ],
}));
