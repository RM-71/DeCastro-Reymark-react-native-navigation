export type ThemeMode = 'light' | 'dark';

export type AppColors = {
  background: string;
  card: string;
  text: string;
  textSecondary: string;
  border: string;
  tint: string;
  tintMuted: string;
  destructive: string;
};

export const lightColors: AppColors = {
  background: '#F2F2F7',
  card: '#FFFFFF',
  text: '#0B0F10',
  textSecondary: '#5A5A66',
  border: 'rgba(0,0,0,0.08)',
  tint: '#0A84FF',
  tintMuted: 'rgba(10,132,255,0.15)',
  destructive: '#FF3B30',
};

export const darkColors: AppColors = {
  background: '#0B0F10',
  card: '#12161A',
  text: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.72)',
  border: 'rgba(255,255,255,0.10)',
  tint: '#0A84FF',
  tintMuted: 'rgba(10,132,255,0.20)',
  destructive: '#FF453A',
};
