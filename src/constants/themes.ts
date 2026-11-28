export type UniverseType = 'hacker' | 'art' | 'acg';

export interface ThemeConfig {
  id: UniverseType;
  name: string;
  slogan: string;
  colors: {
    background: string;
    foreground: string;
    primary: string;
    accent: string;
    card: string;
    nav: string;
    border: string;
  };
  fonts: {
    sans: string;
    mono: string;
    serif?: string;
  };
  styles: {
    borderRadius: string;
    glitch?: boolean;
    glass?: boolean;
    borderWidth: string;
    shadow: string;
    buttonShape: string;
  };
}

export const THEMES: Record<UniverseType, ThemeConfig> = {
  hacker: {
    id: 'hacker',
    name: '极客宇宙',
    slogan: 'POWERED BY TRAE',
    colors: {
      background: 'bg-[#020203]',
      foreground: 'text-white',
      primary: 'border-white/10',
      accent: 'bg-[#2de38e]', // Trae's signature green
      card: 'bg-[#0d0d10]',
      nav: 'bg-[#0d0d10]/80',
      border: 'border-white/5',
    },
    fonts: {
      sans: 'font-sans',
      mono: 'font-mono',
    },
    styles: {
      borderRadius: 'rounded-2xl',
      glitch: false, // Trae style is more sleek than glitchy
      glass: true,
      borderWidth: 'border-[1.5px]',
      shadow: 'shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_20px_rgba(45,227,142,0.1)]',
      buttonShape: 'rounded-xl',
    },
  },
  art: {
    id: 'art',
    name: '艺术馆',
    slogan: 'SILENCE & LIGHT',
    colors: {
      background: 'bg-[#f4f1ea]',
      foreground: 'text-[#1a1a1a]',
      primary: 'border-[#1a1a1a]',
      accent: 'bg-[#8c7e6a]',
      card: 'bg-white',
      nav: 'bg-white/90',
      border: 'border-black/10',
    },
    fonts: {
      sans: 'font-serif',
      mono: 'font-mono',
      serif: 'font-serif',
    },
    styles: {
      borderRadius: 'rounded-sm',
      borderWidth: 'border-[1px]',
      shadow: 'shadow-sm',
      buttonShape: 'rounded-sm',
    },
  },
  acg: {
    id: 'acg',
    name: '二次元',
    slogan: 'LOVE & DREAMS',
    colors: {
      background: 'bg-gradient-to-br from-[#ffdce0] via-[#ffeef0] to-[#e6f0ff]',
      foreground: 'text-[#831843]',
      primary: 'border-[#f472b6]/55',
      accent: 'bg-[#ec4899]',
      card: 'bg-white/95',
      nav: 'bg-white/85',
      border: 'border-[#f472b6]/30',
    },
    fonts: {
      sans: 'font-sans',
      mono: 'font-mono',
    },
    styles: {
      borderRadius: 'rounded-[2rem]',
      glass: true,
      borderWidth: 'border-4',
      shadow: 'shadow-[0_10px_30px_rgba(255,148,180,0.2)]',
      buttonShape: 'rounded-full',
    },
  },
};
