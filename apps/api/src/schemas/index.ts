import { z } from 'zod';

// Script schemas
export const ScriptAnalysisRequestSchema = z.object({
  content: z.string().min(10).max(5000),
  title: z.string().min(3).max(100).optional(),
  genre: z.string().optional(),
  targetAudience: z.string().optional(),
});

export const ScriptAnalysisResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    scenes: z.array(z.object({
      id: z.string(),
      title: z.string(),
      description: z.string(),
      characters: z.array(z.string()),
      emotion: z.enum(['joy', 'sadness', 'anger', 'fear', 'surprise', 'neutral']),
      duration: z.number(),
      visualStyle: z.string(),
      order: z.number(),
    })),
    mainCharacters: z.array(z.string()),
    emotions: z.array(z.enum(['joy', 'sadness', 'anger', 'fear', 'surprise', 'neutral'])),
    visualStyles: z.array(z.string()),
    suggestedGenres: z.array(z.string()),
    estimatedDuration: z.number(),
    complexity: z.enum(['simple', 'medium', 'complex']),
  }),
});

// Prompt schemas
export const PromptOptimizationRequestSchema = z.object({
  script: z.string().min(10).max(5000),
  modelType: z.enum(['sora', 'runway', 'keling', 'stable-video']),
  platform: z.enum(['tiktok', 'instagram', 'youtube', 'facebook']),
  genre: z.string().optional(),
  targetAudience: z.string().optional(),
  enhanceEmotions: z.boolean().default(true),
  includePlatformTags: z.boolean().default(true),
});

export const PromptOptimizationResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    id: z.string(),
    original: z.string(),
    optimized: z.string(),
    modelType: z.enum(['sora', 'runway', 'keling', 'stable-video']),
    platform: z.enum(['tiktok', 'instagram', 'youtube', 'facebook']),
    optimizationScore: z.number(),
    improvements: z.array(z.string()),
    estimatedPerformance: z.number(),
    createdAt: z.date(),
  }),
});

export const ABTestRequestSchema = z.object({
  basePromptId: z.string(),
  variations: z.number().min(1).max(5).default(2),
});

export const ABTestResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    basePrompt: z.object({
      id: z.string(),
      optimized: z.string(),
      optimizationScore: z.number(),
    }),
    variations: z.array(z.object({
      id: z.string(),
      optimized: z.string(),
      optimizationScore: z.number(),
    })),
  }),
});

// Error schema
export const ErrorResponseSchema = z.object({
  success: z.literal(false),
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.any().optional(),
  }),
});

// Health check schema
export const HealthResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    status: z.enum(['healthy', 'degraded', 'unhealthy']),
    timestamp: z.string(),
    uptime: z.number(),
    version: z.string(),
    services: z.record(z.object({
      status: z.enum(['up', 'down', 'degraded']),
      responseTime: z.number().optional(),
      lastCheck: z.string(),
    })),
  }),
});

// Type exports
export type ScriptAnalysisRequest = z.infer<typeof ScriptAnalysisRequestSchema>;
export type ScriptAnalysisResponse = z.infer<typeof ScriptAnalysisResponseSchema>;
export type PromptOptimizationRequest = z.infer<typeof PromptOptimizationRequestSchema>;
export type PromptOptimizationResponse = z.infer<typeof PromptOptimizationResponseSchema>;
export type ABTestRequest = z.infer<typeof ABTestRequestSchema>;
export type ABTestResponse = z.infer<typeof ABTestResponseSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
export type HealthResponse = z.infer<typeof HealthResponseSchema>;