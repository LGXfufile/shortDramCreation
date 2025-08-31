import { AIModel, PlatformType, LocaleConfig, ThemeColors, BreakpointConfig, SpacingScale } from '@short-drama/types';

// ===== AI Model Configuration =====
export const AI_MODELS: Record<AIModel, { 
  name: string; 
  description: string; 
  maxDuration: number;
  aspectRatios: string[];
  pricing: number;
}> = {
  sora: {
    name: 'OpenAI Sora',
    description: 'State-of-the-art video generation with physics understanding',
    maxDuration: 60,
    aspectRatios: ['16:9', '9:16', '1:1', '4:3'],
    pricing: 0.5,
  },
  runway: {
    name: 'Runway Gen-4',
    description: 'Professional video generation with advanced controls',
    maxDuration: 16,
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricing: 0.3,
  },
  keling: {
    name: 'KeLing (可灵)',
    description: 'Chinese AI video model with excellent quality',
    maxDuration: 10,
    aspectRatios: ['16:9', '9:16', '1:1', '3:4'],
    pricing: 0.2,
  },
  'stable-video': {
    name: 'Stable Video',
    description: 'Open-source video generation model',
    maxDuration: 4,
    aspectRatios: ['16:9', '9:16'],
    pricing: 0.1,
  },
};

// ===== Platform Configuration =====
export const PLATFORMS: Record<PlatformType, {
  name: string;
  maxDuration: number;
  recommendedAspectRatio: string;
  maxFileSize: number; // MB
  supportedFormats: string[];
  trending: string[];
}> = {
  tiktok: {
    name: 'TikTok',
    maxDuration: 180,
    recommendedAspectRatio: '9:16',
    maxFileSize: 500,
    supportedFormats: ['mp4', 'mov'],
    trending: ['dance', 'comedy', 'lifestyle', 'food'],
  },
  instagram: {
    name: 'Instagram Reels',
    maxDuration: 90,
    recommendedAspectRatio: '9:16',
    maxFileSize: 250,
    supportedFormats: ['mp4', 'mov'],
    trending: ['fashion', 'travel', 'fitness', 'art'],
  },
  youtube: {
    name: 'YouTube Shorts',
    maxDuration: 60,
    recommendedAspectRatio: '9:16',
    maxFileSize: 1000,
    supportedFormats: ['mp4', 'mov', 'avi'],
    trending: ['education', 'gaming', 'tech', 'music'],
  },
  facebook: {
    name: 'Facebook',
    maxDuration: 120,
    recommendedAspectRatio: '16:9',
    maxFileSize: 400,
    supportedFormats: ['mp4', 'mov'],
    trending: ['news', 'family', 'community', 'business'],
  },
};

// ===== Southeast Asia Locales =====
export const SEA_LOCALES: LocaleConfig[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇺🇸',
    currency: 'USD',
    paymentMethods: [
      { id: 'visa', name: 'Visa', type: 'card', available: true, icon: 'visa' },
      { id: 'mastercard', name: 'Mastercard', type: 'card', available: true, icon: 'mastercard' },
      { id: 'paypal', name: 'PayPal', type: 'wallet', available: true, icon: 'paypal' },
    ],
  },
  {
    code: 'th',
    name: 'Thai',
    nativeName: 'ไทย',
    flag: '🇹🇭',
    currency: 'THB',
    paymentMethods: [
      { id: 'promptpay', name: 'PromptPay', type: 'wallet', available: true, icon: 'promptpay' },
      { id: 'truemoney', name: 'TrueMoney', type: 'wallet', available: true, icon: 'truemoney' },
      { id: 'bank-transfer', name: 'Bank Transfer', type: 'bank', available: true, icon: 'bank' },
    ],
  },
  {
    code: 'vi',
    name: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    flag: '🇻🇳',
    currency: 'VND',
    paymentMethods: [
      { id: 'momo', name: 'MoMo', type: 'wallet', available: true, icon: 'momo' },
      { id: 'zalopay', name: 'ZaloPay', type: 'wallet', available: true, icon: 'zalopay' },
      { id: 'vietqr', name: 'VietQR', type: 'bank', available: true, icon: 'vietqr' },
    ],
  },
  {
    code: 'id',
    name: 'Indonesian',
    nativeName: 'Bahasa Indonesia',
    flag: '🇮🇩',
    currency: 'IDR',
    paymentMethods: [
      { id: 'gopay', name: 'GoPay', type: 'wallet', available: true, icon: 'gopay' },
      { id: 'ovo', name: 'OVO', type: 'wallet', available: true, icon: 'ovo' },
      { id: 'dana', name: 'DANA', type: 'wallet', available: true, icon: 'dana' },
    ],
  },
];

// ===== Design System Configuration =====
export const THEME_COLORS: Record<string, ThemeColors> = {
  'sea-breeze': {
    primary: '#22c55e', // emerald-500
    secondary: '#06b6d4', // cyan-500
    accent: '#f59e0b', // amber-500
    background: '#ffffff',
    surface: '#f8fafc', // slate-50
    text: '#0f172a', // slate-900
    textSecondary: '#64748b', // slate-500
    border: '#e2e8f0', // slate-200
    success: '#10b981', // emerald-500
    warning: '#f59e0b', // amber-500
    error: '#ef4444', // red-500
    info: '#3b82f6', // blue-500
  },
  'golden-temple': {
    primary: '#f59e0b', // amber-500
    secondary: '#a855f7', // purple-500
    accent: '#ec4899', // pink-500
    background: '#fefce8', // yellow-50
    surface: '#fffbeb', // amber-50
    text: '#451a03', // amber-900
    textSecondary: '#92400e', // amber-700
    border: '#fde68a', // amber-200
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  'tropical-night': {
    primary: '#10b981', // emerald-500
    secondary: '#f43f5e', // rose-500
    accent: '#8b5cf6', // violet-500
    background: '#0f172a', // slate-900
    surface: '#1e293b', // slate-800
    text: '#f1f5f9', // slate-100
    textSecondary: '#94a3b8', // slate-400
    border: '#334155', // slate-700
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
};

export const BREAKPOINTS: BreakpointConfig = {
  mobile: '480px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
};

export const SPACING: SpacingScale = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
};

// ===== API Configuration =====
export const API_CONFIG = {
  baseURL: process.env.NODE_ENV === 'production' 
    ? 'https://api.shortdrama.ai' 
    : 'http://localhost:3001',
  timeout: 30000,
  retries: 3,
};

// ===== Feature Flags =====
export const FEATURE_FLAGS = {
  MULTI_LANGUAGE_SUPPORT: true,
  A_B_TESTING: true,
  ANALYTICS: true,
  PAYMENT_INTEGRATION: false, // Enable when ready
  MOBILE_APP: true,
  ENTERPRISE_FEATURES: false,
};

// ===== Prompt Templates =====
export const DEFAULT_PROMPT_TEMPLATES = {
  romance: {
    template: 'A romantic scene showing {characters} in {setting}, with {emotion} atmosphere, cinematic lighting, professional video quality',
    variables: ['characters', 'setting', 'emotion'],
  },
  comedy: {
    template: 'A funny comedic scene with {characters} doing {action} in {setting}, bright colorful lighting, engaging and entertaining',
    variables: ['characters', 'action', 'setting'],
  },
  drama: {
    template: 'An emotional dramatic scene featuring {characters} in {setting}, {emotion} mood, cinematic composition, high production value',
    variables: ['characters', 'setting', 'emotion'],
  },
  action: {
    template: 'An intense action scene with {characters} performing {action} in {setting}, dynamic camera movement, high energy',
    variables: ['characters', 'action', 'setting'],
  },
};

// ===== Validation Rules =====
export const VALIDATION_RULES = {
  script: {
    minLength: 10,
    maxLength: 5000,
  },
  prompt: {
    minLength: 5,
    maxLength: 1000,
  },
  title: {
    minLength: 3,
    maxLength: 100,
  },
};