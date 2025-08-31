import { AIModel, PlatformType, OptimizedPrompt, ScriptScene } from '@short-drama/types';
import { AI_MODELS, PLATFORMS, DEFAULT_PROMPT_TEMPLATES } from '@short-drama/config';

export interface PromptOptimizationOptions {
  modelType: AIModel;
  platform: PlatformType;
  genre?: string;
  targetAudience?: string;
  enhanceEmotions?: boolean;
  includePlatformTags?: boolean;
}

export interface OptimizationSuggestion {
  type: 'improvement' | 'warning' | 'tip';
  category: 'structure' | 'keywords' | 'platform' | 'model';
  message: string;
  impact: number; // 1-10 score
}

export class PromptOptimizer {
  private static readonly OPTIMIZATION_RULES = {
    sora: {
      keywords: ['cinematic', 'professional', 'high quality', '4K', 'detailed'],
      structure: 'Subject + Action + Setting + Style + Quality',
      maxLength: 500,
      requirements: ['physics-based', 'realistic lighting', 'temporal consistency'],
    },
    runway: {
      keywords: ['professional video', 'smooth motion', 'detailed', 'artistic'],
      structure: 'Action + Subject + Environment + Camera + Style',
      maxLength: 300,
      requirements: ['motion description', 'camera movement', 'lighting'],
    },
    keling: {
      keywords: ['高质量', 'professional', 'detailed', 'cinematic'],
      structure: 'Subject + Action + Scene + Style + Quality',
      maxLength: 400,
      requirements: ['Chinese-friendly', 'cultural context', 'detailed description'],
    },
    'stable-video': {
      keywords: ['stable', 'consistent', 'detailed', 'clear'],
      structure: 'Simple Subject + Clear Action + Basic Style',
      maxLength: 200,
      requirements: ['simple prompts', 'clear descriptions', 'minimal complexity'],
    },
  };

  private static readonly PLATFORM_OPTIMIZATIONS = {
    tiktok: {
      keywords: ['trending', 'viral', 'engaging', 'fast-paced', 'young audience'],
      aspectRatio: '9:16',
      duration: 'short',
      style: 'dynamic, colorful, high energy',
    },
    instagram: {
      keywords: ['aesthetic', 'beautiful', 'trendy', 'lifestyle', 'inspiring'],
      aspectRatio: '9:16',
      duration: 'short',
      style: 'polished, stylish, visually appealing',
    },
    youtube: {
      keywords: ['professional', 'informative', 'engaging', 'high quality'],
      aspectRatio: '9:16',
      duration: 'medium',
      style: 'professional, clear, well-lit',
    },
    facebook: {
      keywords: ['relatable', 'shareable', 'community', 'emotional'],
      aspectRatio: '16:9',
      duration: 'medium',
      style: 'accessible, clear, emotionally engaging',
    },
  };

  /**
   * Optimize Chinese script to English prompt for AI video generation
   */
  static async optimizePrompt(
    chineseScript: string,
    scenes: ScriptScene[],
    options: PromptOptimizationOptions
  ): Promise<OptimizedPrompt> {
    const { modelType, platform, genre, enhanceEmotions = true, includePlatformTags = true } = options;
    
    // Step 1: Translate and enhance core content
    const corePrompt = await this.translateAndEnhanceScript(chineseScript, scenes[0], genre);
    
    // Step 2: Apply model-specific optimizations
    const modelOptimized = this.applyModelOptimizations(corePrompt, modelType);
    
    // Step 3: Apply platform-specific optimizations
    const platformOptimized = this.applyPlatformOptimizations(modelOptimized, platform, includePlatformTags);
    
    // Step 4: Enhance emotions if requested
    const emotionEnhanced = enhanceEmotions 
      ? this.enhanceEmotionalLanguage(platformOptimized, scenes[0].emotion)
      : platformOptimized;
    
    // Step 5: Apply final quality enhancements
    const finalOptimized = this.applyQualityEnhancements(emotionEnhanced, modelType);
    
    // Step 6: Calculate optimization score
    const score = this.calculateOptimizationScore(chineseScript, finalOptimized, options);
    
    // Step 7: Generate improvement suggestions
    const improvements = this.generateImprovements(chineseScript, finalOptimized, options);
    
    // Step 8: Estimate performance
    const estimatedPerformance = this.estimatePerformance(finalOptimized, platform, modelType);
    
    return {
      id: this.generateId(),
      original: chineseScript,
      optimized: finalOptimized,
      modelType,
      platform,
      optimizationScore: score,
      improvements,
      estimatedPerformance,
      createdAt: new Date(),
    };
  }

  private static async translateAndEnhanceScript(
    chineseScript: string,
    scene: ScriptScene,
    genre?: string
  ): Promise<string> {
    // Basic translation and enhancement (in production, use AI translation API)
    const translationMap: Record<string, string> = {
      '男主': 'male protagonist',
      '女主': 'female protagonist',
      '办公室': 'modern office',
      '咖啡厅': 'cozy coffee shop',
      '公园': 'beautiful park',
      '家里': 'comfortable home',
      '学校': 'school campus',
      '餐厅': 'elegant restaurant',
      '商场': 'shopping mall',
      '医院': 'hospital',
      '酒店': 'luxury hotel',
      '开心': 'joyful and happy',
      '伤心': 'sad and emotional',
      '愤怒': 'angry and intense',
      '紧张': 'tense and anxious',
      '浪漫': 'romantic and tender',
      '搞笑': 'funny and comedic',
    };

    let enhanced = chineseScript;
    
    // Apply basic translations
    Object.entries(translationMap).forEach(([chinese, english]) => {
      enhanced = enhanced.replace(new RegExp(chinese, 'g'), english);
    });

    // Add genre-specific enhancements
    if (genre) {
      const template = DEFAULT_PROMPT_TEMPLATES[genre as keyof typeof DEFAULT_PROMPT_TEMPLATES];
      if (template) {
        enhanced = this.applyTemplate(enhanced, template, scene);
      }
    }

    // Add basic cinematic qualities
    enhanced = `${enhanced}, cinematic composition, professional lighting, high production value`;
    
    return enhanced;
  }

  private static applyTemplate(
    content: string,
    template: { template: string; variables: string[] },
    scene: ScriptScene
  ): string {
    let result = template.template;
    
    // Replace template variables with scene data
    const replacements: Record<string, string> = {
      characters: scene.characters.join(' and '),
      setting: 'modern urban setting',
      emotion: scene.emotion,
      action: 'engaging interaction',
    };

    template.variables.forEach(variable => {
      const replacement = replacements[variable] || `{${variable}}`;
      result = result.replace(new RegExp(`{${variable}}`, 'g'), replacement);
    });

    return `${content}, ${result}`;
  }

  private static applyModelOptimizations(prompt: string, modelType: AIModel): string {
    const rules = this.OPTIMIZATION_RULES[modelType];
    
    let optimized = prompt;
    
    // Add model-specific keywords
    const keywordString = rules.keywords.join(', ');
    optimized = `${optimized}, ${keywordString}`;
    
    // Add model requirements
    const requirementString = rules.requirements.join(', ');
    optimized = `${optimized}, ${requirementString}`;
    
    // Ensure proper structure (this is simplified - in production use AI to restructure)
    optimized = this.enforceStructure(optimized, rules.structure);
    
    // Truncate if too long
    if (optimized.length > rules.maxLength) {
      optimized = optimized.substring(0, rules.maxLength) + '...';
    }
    
    return optimized;
  }

  private static applyPlatformOptimizations(
    prompt: string,
    platform: PlatformType,
    includeTags: boolean
  ): string {
    const platformRules = this.PLATFORM_OPTIMIZATIONS[platform];
    
    let optimized = prompt;
    
    if (includeTags) {
      // Add platform-specific style keywords
      const styleKeywords = platformRules.keywords.join(', ');
      optimized = `${optimized}, ${styleKeywords}`;
      
      // Add technical specifications
      optimized = `${optimized}, ${platformRules.aspectRatio} aspect ratio, ${platformRules.style}`;
    }
    
    return optimized;
  }

  private static enhanceEmotionalLanguage(prompt: string, emotion: string): string {
    const emotionEnhancements: Record<string, string[]> = {
      joy: ['bright and uplifting', 'warm golden lighting', 'cheerful atmosphere'],
      sadness: ['melancholic mood', 'soft blue lighting', 'emotional depth'],
      anger: ['intense and dramatic', 'bold red lighting', 'powerful energy'],
      fear: ['suspenseful atmosphere', 'dramatic shadows', 'tense mood'],
      surprise: ['dynamic and unexpected', 'bright lighting changes', 'energetic'],
      neutral: ['balanced composition', 'natural lighting', 'professional'],
    };

    const enhancements = emotionEnhancements[emotion] || emotionEnhancements.neutral;
    return `${prompt}, ${enhancements.join(', ')}`;
  }

  private static applyQualityEnhancements(prompt: string, modelType: AIModel): string {
    const qualityTerms = [
      'professional video quality',
      'sharp details',
      'smooth motion',
      'perfect exposure',
      'cinematic color grading'
    ];

    // Model-specific quality terms
    if (modelType === 'sora') {
      qualityTerms.push('physics-accurate', 'temporal consistency', '4K resolution');
    } else if (modelType === 'runway') {
      qualityTerms.push('artistic direction', 'creative cinematography');
    }

    return `${prompt}, ${qualityTerms.join(', ')}`;
  }

  private static enforceStructure(prompt: string, structure: string): string {
    // Simplified structure enforcement
    // In production, use AI to properly restructure the prompt
    return `${prompt} [Structure: ${structure}]`;
  }

  private static calculateOptimizationScore(
    original: string,
    optimized: string,
    options: PromptOptimizationOptions
  ): number {
    let score = 60; // Base score

    // Length optimization
    const optimalLength = this.OPTIMIZATION_RULES[options.modelType].maxLength * 0.8;
    if (optimized.length >= optimalLength * 0.5 && optimized.length <= optimalLength) {
      score += 10;
    }

    // Keyword presence
    const modelKeywords = this.OPTIMIZATION_RULES[options.modelType].keywords;
    const keywordCount = modelKeywords.filter(keyword => 
      optimized.toLowerCase().includes(keyword.toLowerCase())
    ).length;
    score += Math.min(15, keywordCount * 3);

    // Platform optimization
    const platformKeywords = this.PLATFORM_OPTIMIZATIONS[options.platform].keywords;
    const platformKeywordCount = platformKeywords.filter(keyword =>
      optimized.toLowerCase().includes(keyword.toLowerCase())
    ).length;
    score += Math.min(10, platformKeywordCount * 2);

    // Quality terms
    const qualityTerms = ['professional', 'high quality', 'cinematic', 'detailed'];
    const qualityCount = qualityTerms.filter(term =>
      optimized.toLowerCase().includes(term)
    ).length;
    score += Math.min(5, qualityCount);

    return Math.min(100, score);
  }

  private static generateImprovements(
    original: string,
    optimized: string,
    options: PromptOptimizationOptions
  ): string[] {
    const improvements: string[] = [];

    // Check for basic improvements
    if (!optimized.includes('cinematic')) {
      improvements.push('Added cinematic quality keywords');
    }

    if (!optimized.includes('professional')) {
      improvements.push('Enhanced professional terminology');
    }

    // Model-specific improvements
    const modelKeywords = this.OPTIMIZATION_RULES[options.modelType].keywords;
    const addedKeywords = modelKeywords.filter(keyword =>
      optimized.includes(keyword) && !original.includes(keyword)
    );
    
    if (addedKeywords.length > 0) {
      improvements.push(`Optimized for ${options.modelType}: ${addedKeywords.join(', ')}`);
    }

    // Platform-specific improvements
    const platformKeywords = this.PLATFORM_OPTIMIZATIONS[options.platform].keywords;
    const addedPlatformKeywords = platformKeywords.filter(keyword =>
      optimized.includes(keyword) && !original.includes(keyword)
    );

    if (addedPlatformKeywords.length > 0) {
      improvements.push(`Optimized for ${options.platform}: ${addedPlatformKeywords.join(', ')}`);
    }

    return improvements;
  }

  private static estimatePerformance(
    prompt: string,
    platform: PlatformType,
    modelType: AIModel
  ): number {
    let performance = 50; // Base performance

    // Model capability factor
    const modelCapabilities: Record<AIModel, number> = {
      sora: 95,
      runway: 85,
      keling: 80,
      'stable-video': 70,
    };
    performance += (modelCapabilities[modelType] - 50) * 0.3;

    // Platform suitability
    const platformFactors: Record<PlatformType, number> = {
      tiktok: 90,
      instagram: 85,
      youtube: 80,
      facebook: 75,
    };
    performance += (platformFactors[platform] - 50) * 0.2;

    // Prompt quality indicators
    const qualityIndicators = [
      'professional', 'cinematic', 'high quality', 'detailed',
      'lighting', 'composition', 'smooth', 'clear'
    ];
    
    const qualityScore = qualityIndicators.filter(indicator =>
      prompt.toLowerCase().includes(indicator)
    ).length;
    performance += Math.min(20, qualityScore * 2.5);

    return Math.min(100, Math.round(performance));
  }

  private static generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  /**
   * Generate A/B test variations of a prompt
   */
  static generateABVariations(basePrompt: OptimizedPrompt, count: number = 2): OptimizedPrompt[] {
    const variations: OptimizedPrompt[] = [];
    
    const variationStrategies = [
      (prompt: string) => prompt.replace(/cinematic/g, 'artistic'),
      (prompt: string) => `${prompt}, dynamic camera movement`,
      (prompt: string) => prompt.replace(/professional/g, 'premium quality'),
      (prompt: string) => `${prompt}, vibrant colors`,
      (prompt: string) => prompt.replace(/detailed/g, 'intricate details'),
    ];

    for (let i = 0; i < Math.min(count, variationStrategies.length); i++) {
      const variation = {
        ...basePrompt,
        id: this.generateId(),
        optimized: variationStrategies[i](basePrompt.optimized),
        createdAt: new Date(),
      };
      variations.push(variation);
    }

    return variations;
  }
}