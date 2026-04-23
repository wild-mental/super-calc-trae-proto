export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
  }).format(value);
};

export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0].replace(/-/g, '.');
};
