import { FastifyPluginAsync } from 'fastify';
import { 
  ScriptAnalysisRequestSchema, 
  ScriptAnalysisResponseSchema,
  ErrorResponseSchema 
} from '../schemas';
import { ScriptAnalyzer } from '@short-drama/core';

const scriptRoutes: FastifyPluginAsync = async function (fastify) {
  
  fastify.addSchema({
    $id: 'ScriptAnalysisRequest',
    ...ScriptAnalysisRequestSchema,
  });

  fastify.addSchema({
    $id: 'ScriptAnalysisResponse', 
    ...ScriptAnalysisResponseSchema,
  });

  fastify.addSchema({
    $id: 'ErrorResponse',
    ...ErrorResponseSchema,
  });

  // Analyze script endpoint
  fastify.post('/analyze', {
    schema: {
      tags: ['scripts'],
      summary: 'Analyze Chinese script and extract scenes',
      description: 'Analyze a Chinese script to extract scenes, characters, emotions, and other metadata for AI video generation',
      body: { $ref: 'ScriptAnalysisRequest' },
      response: {
        200: { $ref: 'ScriptAnalysisResponse' },
        400: { $ref: 'ErrorResponse' },
        500: { $ref: 'ErrorResponse' },
      },
    }
  }, async (request, reply) => {
    try {
      const { content, title, genre, targetAudience } = request.body as any;
      
      // Validate input
      const validation = ScriptAnalysisRequestSchema.safeParse(request.body);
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

      // Analyze script
      const analysisResult = ScriptAnalyzer.analyzeScript(content);

      // Return successful response
      return reply.status(200).send({
        success: true,
        data: analysisResult,
      });

    } catch (error) {
      fastify.log.error('Script analysis error:', error);
      
      return reply.status(500).send({
        success: false,
        error: {
          code: 'ANALYSIS_ERROR',
          message: 'Failed to analyze script',
          details: error instanceof Error ? error.message : 'Unknown error',
        },
      });
    }
  });

  // Get script analysis by ID (placeholder for database implementation)
  fastify.get('/:id/analysis', {
    schema: {
      tags: ['scripts'],
      summary: 'Get script analysis by ID',
      description: 'Retrieve a previously analyzed script by its ID',
      params: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string' },
        },
      },
      response: {
        200: { $ref: 'ScriptAnalysisResponse' },
        404: { $ref: 'ErrorResponse' },
        500: { $ref: 'ErrorResponse' },
      },
    }
  }, async (request, reply) => {
    const { id } = request.params as { id: string };
    
    // TODO: Implement database lookup
    // For now, return a mock response
    
    return reply.status(404).send({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Script analysis not found',
      },
    });
  });

  // List user's script analyses (placeholder)
  fastify.get('/', {
    schema: {
      tags: ['scripts'],
      summary: 'List script analyses',
      description: 'Get a paginated list of script analyses for the authenticated user',
      querystring: {
        type: 'object',
        properties: {
          page: { type: 'integer', minimum: 1, default: 1 },
          limit: { type: 'integer', minimum: 1, maximum: 100, default: 20 },
          genre: { type: 'string' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            data: {
              type: 'array',
              items: { $ref: 'ScriptAnalysisResponse' },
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
    // TODO: Implement database query with pagination
    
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

export default scriptRoutes;