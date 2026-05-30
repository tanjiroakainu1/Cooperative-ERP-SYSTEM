export const CANDY_COLORS = [
  '#FF6B35',
  '#FF9F1C',
  '#FFBE0B',
  '#FF8500',
  '#FB5607',
  '#FFB347',
  '#FF5E00',
  '#F97316',
  '#EA580C',
  '#FBBF24',
];

export const CANDY_GRADIENTS = [
  { from: '#FF6B35', to: '#FFBE0B' },
  { from: '#FF9F1C', to: '#FF8500' },
  { from: '#FB5607', to: '#FF006E' },
  { from: '#EA580C', to: '#FBBF24' },
  { from: '#FF5E00', to: '#FFB347' },
  { from: '#F97316', to: '#FDE047' },
];

export function candyColor(index: number): string {
  return CANDY_COLORS[index % CANDY_COLORS.length];
}
