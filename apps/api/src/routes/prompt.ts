import { FastifyPluginAsync } from 'fastify';
import { 
  PromptOptimizationRequestSchema,
  PromptOptimizationResponseSchema,
  ABTestRequestSchema,
  ABTestResponseSchema,
  ErrorResponseSchema 
} from '../schemas';
import { ScriptAnalyzer, PromptOptimizer } from '@short-drama/core';

const promptRoutes: FastifyPluginAsync = async function (fastify) {
  
  fastify.addSchema({
    $id: 'PromptOptimizationRequest',
    ...PromptOptimizationRequestSchema,
  });

  fastify.addSchema({
    $id: 'PromptOptimizationResponse',
    ...PromptOptimizationResponseSchema,
  });

  fastify.addSchema({
    $id: 'ABTestRequest',
    ...ABTestRequestSchema,
  });

  fastify.addSchema({
    $id: 'ABTestResponse',
    ...ABTestResponseSchema,
  });

  // Optimize prompt endpoint
  fastify.post('/optimize', {
    schema: {
      tags: ['prompts'],
      summary: 'Optimize Chinese script to English prompt',
      description: 'Convert and optimize a Chinese script to an English prompt optimized for specific AI models and platforms',
      body: { $ref: 'PromptOptimizationRequest' },
      response: {
        200: { $ref: 'PromptOptimizationResponse' },
        400: { $ref: 'ErrorResponse' },
        500: { $ref: 'ErrorResponse' },
      },
    }
  }, async (request, reply) => {
    try {
      const requestData = request.body as any;
      
      // Validate input
      const validation = PromptOptimizationRequestSchema.safeParse(requestData);
      if (!validation.success) {
        return reply.status(400).send({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid request data',
            details: validation.error.issues,
          },
        });
      }

      const { script, modelType, platform, genre, targetAudience, enhanceEmotions, includePlatformTags } = validation.data;

      // First analyze the script to get scene information
      const scriptAnalysis = ScriptAnalyzer.analyzeScript(script);
      
      if (scriptAnalysis.scenes.length === 0) {
        return reply.status(400).send({
          success: false,
          error: {
            code: 'SCRIPT_ERROR',
            message: 'No valid scenes found in the script',
          },
        });
      }

      // Optimize the prompt
      const optimizationOptions = {
        modelType,
        platform,
        genre,
        targetAudience,
        enhanceEmotions,
        includePlatformTags,
      };

      const optimizedPrompt = await PromptOptimizer.optimizePrompt(
        script,
        scriptAnalysis.scenes,
        optimizationOptions
      );

      return reply.status(200).send({
        success: true,
        data: optimizedPrompt,
      });

    } catch (error) {
      fastify.log.error('Prompt optimization error:', error);
      
      return reply.status(500).send({
        success: false,
        error: {
          code: 'OPTIMIZATION_ERROR',
          message: 'Failed to optimize prompt',
          details: error instanceof Error ? error.message : 'Unknown error',
        },
      });
    }
  });

  // Generate A/B test variations
  fastify.post('/ab-test', {
    schema: {
      tags: ['prompts'],
      summary: 'Generate A/B test variations',
      description: 'Generate multiple variations of an optimized prompt for A/B testing',
      body: { $ref: 'ABTestRequest' },
      response: {
        200: { $ref: 'ABTestResponse' },
        400: { $ref: 'ErrorResponse' },
        404: { $ref: 'ErrorResponse' },
        500: { $ref: 'ErrorResponse' },
      },
    }
  }, async (request, reply) => {
    try {
      const { basePromptId, variations } = request.body as any;
      
      // Validate input
      const validation = ABTestRequestSchema.safeParse(request.body);
      if (!validation.success) {
        return reply.status(400).send({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid request data',
            details: validation.error.issues,
          },
        });
      }

      // TODO: Get base prompt from database
      // For now, return a mock response
      
      return reply.status(404).send({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Base prompt not found',
        },
      });

      // Mock implementation:
      // const basePrompt = await getPromptById(basePromptId);
      // if (!basePrompt) {
      //   return reply.status(404).send({
      //     success: false,
      //     error: {
      //       code: 'NOT_FOUND',
      //       message: 'Base prompt not found',
      //     },
      //   });
      // }

      // const variationPrompts = PromptOptimizer.generateABVariations(basePrompt, variations);
      
      // return reply.status(200).send({
      //   success: true,
      //   data: {
      //     basePrompt: {
      //       id: basePrompt.id,
      //       optimized: basePrompt.optimized,
      //       optimizationScore: basePrompt.optimizationScore,
      //     },
      //     variations: variationPrompts.map(v => ({
      //       id: v.id,
      //       optimized: v.optimized,
      //       optimizationScore: v.optimizationScore,
      //     })),
      //   },
      // });

    } catch (error) {
      fastify.log.error('A/B test generation error:', error);
      
      return reply.status(500).send({
        success: false,
        error: {
          code: 'AB_TEST_ERROR',
          message: 'Failed to generate A/B test variations',
          details: error instanceof Error ? error.message : 'Unknown error',
        },
      });
    }
  });

  // Get prompt by ID (placeholder)
  fastify.get('/:id', {
    schema: {
      tags: ['prompts'],
      summary: 'Get prompt by ID',
      description: 'Retrieve an optimized prompt by its ID',
      params: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string' },
        },
      },
      response: {
        200: { $ref: 'PromptOptimizationResponse' },
        404: { $ref: 'ErrorResponse' },
        500: { $ref: 'ErrorResponse' },
      },
    }
  }, async (request, reply) => {
    const { id } = request.params as { id: string };
    
    // TODO: Implement database lookup
    
    return reply.status(404).send({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Prompt not found',
      },
    });
  });

  // List prompts (placeholder)
  fastify.get('/', {
    schema: {
      tags: ['prompts'],
      summary: 'List optimized prompts',
      description: 'Get a paginated list of optimized prompts for the authenticated user',
      querystring: {
        type: 'object',
        properties: {
          page: { type: 'integer', minimum: 1, default: 1 },
          limit: { type: 'integer', minimum: 1, maximum: 100, default: 20 },
          modelType: { 
            type: 'string',
            enum: ['sora', 'runway', 'keling', 'stable-video'],
          },
          platform: {
            type: 'string',
            enum: ['tiktok', 'instagram', 'youtube', 'facebook'],
          },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            data: {
              type: 'array',
              items: { $ref: 'PromptOptimizationResponse' },
            },
            pagination: {
              type: 'object',
              properties: {
                page: { type: 'integer' },
                limit: { type: 'integer' },
                total: { type: 'integer' },
                totalPages: { type: 'integer' },
              },
            },
          },
        },
        500: { $ref: 'ErrorResponse' },
      },
    }
  }, async (request, reply) => {
    // TODO: Implement database query with pagination and filters
    
    return reply.status(200).send({
      success: true,
      data: [],
      pagination: {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    });
  });
};

export default promptRoutes;