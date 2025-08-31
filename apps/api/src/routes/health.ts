import { FastifyPluginAsync } from 'fastify';
import { HealthResponseSchema, ErrorResponseSchema } from '../schemas';

const healthRoutes: FastifyPluginAsync = async function (fastify) {
  
  fastify.addSchema({
    $id: 'HealthResponse',
    ...HealthResponseSchema,
  });

  // Health check endpoint
  fastify.get('/', {
    schema: {
      tags: ['health'],
      summary: 'Health check',
      description: 'Check the health status of the API server and its dependencies',
      response: {
        200: { $ref: 'HealthResponse' },
        503: { $ref: 'HealthResponse' },
      },
    }
  }, async (request, reply) => {
    const startTime = Date.now();
    
    try {
      // Check various services
      const services = await checkServices();
      const uptime = process.uptime();
      
      // Determine overall status
      const hasUnhealthyServices = Object.values(services).some(service => service.status === 'down');
      const hasDegradedServices = Object.values(services).some(service => service.status === 'degraded');
      
      let overallStatus: 'healthy' | 'degraded' | 'unhealthy';
      if (hasUnhealthyServices) {
        overallStatus = 'unhealthy';
      } else if (hasDegradedServices) {
        overallStatus = 'degraded';
      } else {
        overallStatus = 'healthy';
      }

      const response = {
        success: true,
        data: {
          status: overallStatus,
          timestamp: new Date().toISOString(),
          uptime,
          version: process.env.npm_package_version || '1.0.0',
          services,
        },
      };

      const statusCode = overallStatus === 'unhealthy' ? 503 : 200;
      return reply.status(statusCode).send(response);

    } catch (error) {
      fastify.log.error('Health check error:', error);
      
      return reply.status(503).send({
        success: false,
        data: {
          status: 'unhealthy',
          timestamp: new Date().toISOString(),
          uptime: process.uptime(),
          version: process.env.npm_package_version || '1.0.0',
          services: {
            api: {
              status: 'down',
              lastCheck: new Date().toISOString(),
              responseTime: Date.now() - startTime,
            },
          },
        },
      });
    }
  });

  // Readiness check endpoint
  fastify.get('/ready', {
    schema: {
      tags: ['health'],
      summary: 'Readiness check',
      description: 'Check if the API server is ready to handle requests',
      response: {
        200: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            data: {
              type: 'object',
              properties: {
                ready: { type: 'boolean' },
                timestamp: { type: 'string' },
              },
            },
          },
        },
        503: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            data: {
              type: 'object',
              properties: {
                ready: { type: 'boolean' },
                timestamp: { type: 'string' },
                reason: { type: 'string' },
              },
            },
          },
        },
      },
    }
  }, async (request, reply) => {
    try {
      // Check if all critical services are available
      const services = await checkServices();
      const criticalServices = ['api', 'core'];
      
      const isReady = criticalServices.every(serviceName => 
        services[serviceName]?.status === 'up'
      );

      if (isReady) {
        return reply.status(200).send({
          success: true,
          data: {
            ready: true,
            timestamp: new Date().toISOString(),
          },
        });
      } else {
        const unhealthyServices = criticalServices.filter(serviceName =>
          services[serviceName]?.status !== 'up'
        );
        
        return reply.status(503).send({
          success: false,
          data: {
            ready: false,
            timestamp: new Date().toISOString(),
            reason: `Critical services unavailable: ${unhealthyServices.join(', ')}`,
          },
        });
      }

    } catch (error) {
      fastify.log.error('Readiness check error:', error);
      
      return reply.status(503).send({
        success: false,
        data: {
          ready: false,
          timestamp: new Date().toISOString(),
          reason: 'Internal server error during readiness check',
        },
      });
    }
  });

  // Liveness check endpoint
  fastify.get('/live', {
    schema: {
      tags: ['health'],
      summary: 'Liveness check',
      description: 'Simple liveness check for container orchestration',
      response: {
        200: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            data: {
              type: 'object',
              properties: {
                alive: { type: 'boolean' },
                timestamp: { type: 'string' },
                uptime: { type: 'number' },
              },
            },
          },
        },
      },
    }
  }, async (request, reply) => {
    return reply.status(200).send({
      success: true,
      data: {
        alive: true,
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
      },
    });
  });
};

// Service health checking functions
async function checkServices() {
  const services: Record<string, any> = {};
  const startTime = Date.now();

  // Check API server itself
  services.api = {
    status: 'up',
    responseTime: Date.now() - startTime,
    lastCheck: new Date().toISOString(),
  };

  // Check core business logic
  services.core = await checkCoreService();

  // TODO: Add other service checks
  // services.database = await checkDatabase();
  // services.redis = await checkRedis();
  // services.ai_models = await checkAIModels();

  return services;
}

async function checkCoreService() {
  try {
    // Test script analyzer
    const { ScriptAnalyzer } = await import('@short-drama/core');
    const testResult = ScriptAnalyzer.analyzeScript('测试剧本内容');
    
    if (testResult && typeof testResult === 'object') {
      return {
        status: 'up' as const,
        responseTime: 10,
        lastCheck: new Date().toISOString(),
      };
    } else {
      return {
        status: 'degraded' as const,
        responseTime: 10,
        lastCheck: new Date().toISOString(),
      };
    }
  } catch (error) {
    return {
      status: 'down' as const,
      lastCheck: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export default healthRoutes;