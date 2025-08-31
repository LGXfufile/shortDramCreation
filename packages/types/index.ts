// Core types for the Short Drama Creation Platform

// ===== AI Model Types =====
export type AIModel = 'sora' | 'runway' | 'keling' | 'stable-video';

export type PlatformType = 'tiktok' | 'instagram' | 'youtube' | 'facebook';

// ===== Script & Scene Types =====
export interface ScriptScene {
  id: string;
  title: string;
  description: string;
  characters: string[];
  emotion: EmotionType;
  duration: number; // seconds
  visualStyle: string;
  order: number;
}

export interface Script {
  id: string;
  title: string;
  description: string;
  genre: string;
  targetAudience: string;
  scenes: ScriptScene[];
  language: 'zh-CN' | 'en' | 'th' | 'vi' | 'id';
  createdAt: Date;
  updatedAt: Date;
}

export type EmotionType = 'joy' | 'sadness' | 'anger' | 'fear' | 'surprise' | 'neutral';

// ===== Prompt Types =====
export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  template: string;
  variables: string[];
  modelType: AIModel;
  category: string;
  isPopular: boolean;
}

export interface OptimizedPrompt {
  id: string;
  original: string;
  optimized: string;
  modelType: AIModel;
  platform: PlatformType;
  optimizationScore: number;
  improvements: string[];
  estimatedPerformance: number;
  createdAt: Date;
}

// ===== Generation Types =====
export interface GenerationRequest {
  prompt: string;
  modelType: AIModel;
  platform: PlatformType;
  settings: GenerationSettings;
}

export interface GenerationSettings {
  aspectRatio: string;
  duration: number;
  style: string;
  quality: 'standard' | 'high' | 'ultra';
  fps?: number;
}

export interface GenerationResult {
  id: string;
  requestId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  videoUrl?: string;
  thumbnailUrl?: string;
  metadata: GenerationMetadata;
  error?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface GenerationMetadata {
  model: AIModel;
  platform: PlatformType;
  duration: number;
  resolution: string;
  fileSize: number;
  processingTime: number;
}

// ===== Analytics Types =====
export interface PerformanceMetrics {
  promptId: string;
  platform: PlatformType;
  views: number;
  likes: number;
  shares: number;
  comments: number;
  engagementRate: number;
  conversionRate: number;
  createdAt: Date;
}

export interface ABTestResult {
  id: string;
  promptA: string;
  promptB: string;
  platform: PlatformType;
  metricsA: PerformanceMetrics;
  metricsB: PerformanceMetrics;
  winner: 'A' | 'B' | 'tie';
  confidence: number;
  createdAt: Date;
}

// ===== User Types =====
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  subscription: SubscriptionPlan;
  preferences: UserPreferences;
  createdAt: Date;
  lastLoginAt: Date;
}

export interface UserPreferences {
  language: string;
  theme: 'light' | 'dark' | 'system';
  defaultPlatform: PlatformType;
  preferredModel: AIModel;
  notificationSettings: NotificationSettings;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  marketing: boolean;
  updates: boolean;
}

export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';

// ===== API Response Types =====
export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ===== UI Component Types =====
export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'radio';
  required?: boolean;
  placeholder?: string;
  options?: SelectOption[];
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
  };
}

// ===== Southeast Asia Localization Types =====
export interface LocaleConfig {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  currency: string;
  paymentMethods: PaymentMethod[];
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'card' | 'wallet' | 'bank' | 'cash';
  available: boolean;
  icon: string;
}

// ===== Theme & Design System Types =====
export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  success: string;
  warning: string;
  error: string;
  info: string;
}

export interface BreakpointConfig {
  mobile: string;
  tablet: string;
  desktop: string;
  wide: string;
}

export interface SpacingScale {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
}