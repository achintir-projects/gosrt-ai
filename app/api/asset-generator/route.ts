import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // Check database connection
    try {
      await db.$queryRaw`SELECT 1`
    } catch (dbError) {
      console.error('Database connection error:', dbError)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Database connection failed',
          details: process.env.NODE_ENV === 'development' ? String(dbError) : undefined
        },
        { status: 503 }
      )
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const sourceDSL = searchParams.get('sourceDSL')

    let assets: any[] = []
    try {
      if (type) {
        assets = await db.complianceAsset.findMany({
          where: { type },
          include: {
            generatedServices: {
              include: {
                deploymentRecords: true
              }
            }
          }
        })
      } else if (sourceDSL) {
        assets = await db.complianceAsset.findMany({
          where: { sourceDSL },
          include: {
            generatedServices: {
              include: {
                deploymentRecords: true
              }
            }
          }
        })
      } else {
        assets = await db.complianceAsset.findMany({
          include: {
            generatedServices: {
              include: {
                deploymentRecords: true
              }
            }
          }
        })
      }
    } catch (queryError) {
      console.error('Error querying compliance assets:', queryError)
      // Return empty array instead of failing
    }

    return NextResponse.json({
      success: true,
      data: assets
    })
  } catch (error) {
    console.error('Unexpected error in asset generator API:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? String(error) : undefined
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, type, sourceDSL, dslRule } = body

    if (!name || !type || !sourceDSL) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, type, sourceDSL' },
        { status: 400 }
      )
    }

    // Generate compliance asset configuration based on type
    const generatedConfig = generateAssetConfig(type, dslRule)
    const template = getAssetTemplate(type)

    // Create compliance asset
    const asset = await db.complianceAsset.create({
      data: {
        name,
        type,
        sourceDSL,
        generatedConfig: JSON.stringify(generatedConfig),
        template,
        status: 'GENERATED'
      }
    })

    // Generate service based on asset type
    const service = await generateService(asset.id, type, dslRule)

    return NextResponse.json({
      success: true,
      data: {
        asset,
        service
      }
    })
  } catch (error) {
    console.error('Error creating compliance asset:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create compliance asset' },
      { status: 500 }
    )
  }
}

function generateAssetConfig(type: string, dslRule: any) {
  const baseConfig = {
    version: '1.0.0',
    generatedAt: new Date().toISOString(),
    sourceDSL: dslRule?.id || 'unknown'
  }

  switch (type) {
    case 'DOCKER_SERVICE':
      return {
        ...baseConfig,
        docker: {
          image: 'gosrt/compliance-service:latest',
          ports: [8080],
          environment: {
            NODE_ENV: 'production',
            LOG_LEVEL: 'info'
          },
          healthCheck: {
            path: '/health',
            interval: 30,
            timeout: 10,
            retries: 3
          }
        },
        resources: {
          memory: '512Mi',
          cpu: '250m'
        }
      }

    case 'SDK_CONNECTOR':
      return {
        ...baseConfig,
        sdk: {
          language: dslRule?.language || 'javascript',
          version: '1.0.0',
          dependencies: {
            'gosrt-sdk': '^1.0.0',
            axios: '^1.0.0'
          },
          endpoints: {
            baseUrl: 'https://api.gosrt.com',
            version: 'v1'
          }
        },
        authentication: {
          type: 'bearer',
          tokenEndpoint: '/auth/token'
        }
      }

    case 'API_ENDPOINT':
      return {
        ...baseConfig,
        api: {
          basePath: `/api/compliance/${dslRule?.id}`,
          version: '1.0.0',
          endpoints: [
            {
              method: 'POST',
              path: '/validate',
              description: 'Validate compliance against DSL rule',
              auth: true
            },
            {
              method: 'GET',
              path: '/status',
              description: 'Get service status',
              auth: false
            }
          ]
        },
        rateLimit: {
          requests: 100,
          window: '1h'
        }
      }

    default:
      return baseConfig
  }
}

function getAssetTemplate(type: string): string {
  switch (type) {
    case 'DOCKER_SERVICE':
      return `FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 8080

CMD ["node", "index.js"]`

    case 'SDK_CONNECTOR':
      return `const GOSRT = require('gosrt-sdk');

class ComplianceConnector {
  constructor(config) {
    this.client = new GOSRT.Client(config);
  }

  async validate(data) {
    return await this.client.compliance.validate(data);
  }

  async getStatus() {
    return await this.client.compliance.status();
  }
}

module.exports = ComplianceConnector;`

    case 'API_ENDPOINT':
      return `const express = require('express');
const { ComplianceService } = require('./services/compliance');

const app = express();
app.use(express.json());

const complianceService = new ComplianceService();

app.post('/validate', async (req, res) => {
  try {
    const result = await complianceService.validate(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/status', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

module.exports = app;`

    default:
      return '// Basic compliance asset template'
  }
}

async function generateService(assetId: string, type: string, dslRule: any) {
  const serviceName = `${dslRule?.name || 'compliance'}-service`
  const serviceType = mapTypeToServiceType(type)
  
  const dockerfile = generateDockerfile(type, dslRule)
  const endpoints = generateEndpoints(type, dslRule)
  const sdkStubs = generateSDKStubs(type, dslRule)

  return await db.generatedService.create({
    data: {
      assetId,
      name: serviceName,
      serviceType,
      dockerfile,
      endpoints: JSON.stringify(endpoints),
      sdkStubs,
      status: 'READY'
    }
  })
}

function mapTypeToServiceType(type: string): string {
  const typeMap: Record<string, string> = {
    'DOCKER_SERVICE': 'COMPLIANCE_API',
    'SDK_CONNECTOR': 'CONNECTOR_SDK',
    'API_ENDPOINT': 'REST_API'
  }
  return typeMap[type] || 'GENERIC_SERVICE'
}

function generateDockerfile(type: string, dslRule: any): string {
  const baseDockerfile = `# Generated Dockerfile for ${dslRule?.name || 'Compliance Service'}
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose port
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node healthcheck.js

# Start application
CMD ["node", "index.js"]`

  return baseDockerfile
}

function generateEndpoints(type: string, dslRule: any): any[] {
  const baseEndpoints = [
    {
      method: 'GET',
      path: '/health',
      description: 'Service health check',
      auth: false
    },
    {
      method: 'POST',
      path: '/validate',
      description: 'Validate compliance against rule',
      auth: true,
      requestSchema: {
        type: 'object',
        properties: {
          data: { type: 'object', description: 'Data to validate' }
        },
        required: ['data']
      }
    }
  ]

  if (type === 'API_ENDPOINT') {
    baseEndpoints.push({
      method: 'GET',
      path: '/rule',
      description: 'Get rule information',
      auth: false
    })
  }

  return baseEndpoints
}

function generateSDKStubs(type: string, dslRule: any): string {
  const baseStubs = `/**
 * Generated SDK Stubs for ${dslRule?.name || 'Compliance Service'}
 * Generated at: ${new Date().toISOString()}
 */

class ComplianceSDK {
  constructor(config) {
    this.config = config;
    this.baseUrl = config.baseUrl || 'http://localhost:8080';
  }

  async validate(data) {
    const response = await fetch(\`\${this.baseUrl}/validate\`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': \`Bearer \${this.config.apiKey}\`
      },
      body: JSON.stringify({ data })
    });
    
    if (!response.ok) {
      throw new Error(\`Validation failed: \${response.statusText}\`);
    }
    
    return response.json();
  }

  async getStatus() {
    const response = await fetch(\`\${this.baseUrl}/health\`);
    return response.json();
  }
}

module.exports = ComplianceSDK;`

  return baseStubs
}