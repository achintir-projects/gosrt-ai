"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Store, 
  Download, 
  CheckCircle, 
  Star, 
  Shield, 
  Users,
  TrendingUp,
  Package,
  Code,
  Zap,
  ExternalLink,
  Plus,
  Filter
} from "lucide-react"
import { ConnectorSubmissionModal } from "./connector-submission-modal"
import { markdownToHTML, formatDocumentation } from "@/lib/markdown-to-html"

interface MarketplaceConnector {
  id: string
  name: string
  version: string
  description: string
  category: 'KYC' | 'Sanctions' | 'Chain Analytics' | 'Identity' | 'Compliance' | 'Other'
  publisher: string
  rating: number
  downloads: number
  isCertified: boolean
  endpoints: string[]
  pricing: 'free' | 'premium' | 'enterprise'
  lastUpdated: string
  documentation: string
  examples: string[]
}

interface SDKPackage {
  id: string
  language: 'Python' | 'JavaScript' | 'Java'
  name: string
  version: string
  description: string
  downloadUrl: string
  installation: string
  features: string[]
  examples: string[]
}

export function MarketplaceDashboard() {
  const [connectors, setConnectors] = useState<MarketplaceConnector[]>([])
  const [sdks, setSdks] = useState<SDKPackage[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [loading, setLoading] = useState(true)
  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false)
  const [documentationContent, setDocumentationContent] = useState<{[key: string]: string}>({})

  useEffect(() => {
    fetchMarketplaceData()
    fetchDocumentationContent()
  }, [])

  const fetchMarketplaceData = async () => {
    try {
      setLoading(true)
      
      // Mock marketplace connectors
      const mockConnectors: MarketplaceConnector[] = [
        {
          id: 'kyc_service_pro',
          name: 'KYC Service Pro',
          version: '2.1.0',
          description: 'Advanced Know Your Customer verification with global coverage and real-time screening',
          category: 'KYC',
          publisher: 'IdentityVerify Inc.',
          rating: 4.8,
          downloads: 15420,
          isCertified: true,
          endpoints: ['/api/kyc/verify', '/api/kyc/status', '/api/kyc/documents'],
          pricing: 'premium',
          lastUpdated: '2025-06-20',
          documentation: 'https://docs.identityverify.com/kyc-pro',
          examples: ['Customer onboarding', 'Periodic verification', 'Document verification']
        },
        {
          id: 'global_sanctions_screen',
          name: 'Global Sanctions Screen',
          version: '1.5.2',
          description: 'Comprehensive sanctions screening covering 200+ countries and 50+ watchlists',
          category: 'Sanctions',
          publisher: 'ComplianceTech Ltd.',
          rating: 4.9,
          downloads: 12350,
          isCertified: true,
          endpoints: ['/api/sanctions/screen', '/api/sanctions/update', '/api/sanctions/reports'],
          pricing: 'enterprise',
          lastUpdated: '2025-06-18',
          documentation: 'https://docs.compliancetech.com/sanctions',
          examples: ['Transaction screening', 'Customer screening', 'Batch processing']
        },
        {
          id: 'chain_analytics_plus',
          name: 'Chain Analytics Plus',
          version: '3.0.1',
          description: 'Blockchain transaction analysis with AI-powered risk assessment and pattern detection',
          category: 'Chain Analytics',
          publisher: 'BlockAnalytix Corp.',
          rating: 4.7,
          downloads: 9876,
          isCertified: true,
          endpoints: ['/api/chain/analyze', '/api/chain/monitor', '/api/chain/alerts'],
          pricing: 'premium',
          lastUpdated: '2025-06-22',
          documentation: 'https://docs.blockanalytix.com/chain-plus',
          examples: ['AML analysis', 'Risk scoring', 'Pattern detection']
        },
        {
          id: 'identity_verify_basic',
          name: 'Identity Verify Basic',
          version: '1.0.0',
          description: 'Essential identity verification services for startups and small businesses',
          category: 'Identity',
          publisher: 'QuickID Services',
          rating: 4.2,
          downloads: 5678,
          isCertified: false,
          endpoints: ['/api/identity/verify', '/api/identity/check'],
          pricing: 'free',
          lastUpdated: '2025-06-15',
          documentation: 'https://docs.quickid.com/basic',
          examples: ['Basic verification', 'Email verification', 'Phone verification']
        },
        {
          id: 'aml_compliance_engine',
          name: 'AML Compliance Engine',
          version: '2.3.0',
          description: 'Complete AML compliance solution with SAR generation and regulatory reporting',
          category: 'Compliance',
          publisher: 'RegTech Solutions',
          rating: 4.6,
          downloads: 8765,
          isCertified: true,
          endpoints: ['/api/aml/check', '/api/aml/report', '/api/aml/risk'],
          pricing: 'enterprise',
          lastUpdated: '2025-06-21',
          documentation: 'https://docs.regtechsolutions.com/aml-engine',
          examples: ['Transaction monitoring', 'SAR filing', 'Risk assessment']
        }
      ]
      
      // Mock SDK packages
      const mockSdks: SDKPackage[] = [
        {
          id: 'python-sdk-1',
          language: 'Python',
          name: 'GOSRT Python SDK',
          version: '1.0.0',
          description: 'Official Python SDK for GOSRT system integration',
          downloadUrl: '/sdks/python/gosrt-sdk.py',
          installation: 'pip install gosrt-sdk',
          features: [
            'Knowledge Object management',
            'DSL Rule compilation',
            'Decision Bundle operations',
            'ZK Proof generation',
            'Async support',
            'Comprehensive error handling'
          ],
          examples: [
            'Basic KYC integration',
            'Cross-border compliance',
            'Workflow orchestration'
          ]
        },
        {
          id: 'javascript-sdk-1',
          language: 'JavaScript',
          name: 'GOSRT JavaScript SDK',
          version: '1.0.0',
          description: 'Official JavaScript SDK for browser and Node.js environments',
          downloadUrl: '/sdks/javascript/gosrt-sdk.js',
          installation: 'npm install @gosrt/sdk',
          features: [
            'Browser and Node.js support',
            'Promise-based API',
            'TypeScript definitions',
            'Marketplace connectors',
            'Real-time updates',
            'Lightweight footprint'
          ],
          examples: [
            'Web application integration',
            'React components',
            'Real-time compliance checks'
          ]
        },
        {
          id: 'java-sdk-1',
          language: 'Java',
          name: 'GOSRT Java SDK',
          version: '1.0.0',
          description: 'Official Java SDK for enterprise applications',
          downloadUrl: '/sdks/java/GOSRTClient.java',
          installation: 'implementation \'com.gosrt:sdk:1.0.0\'',
          features: [
            'Enterprise-grade reliability',
            'Spring Boot integration',
            'Async operations',
            'Comprehensive logging',
            'Maven/Gradle support',
            'JVM optimization'
          ],
          examples: [
            'Enterprise application integration',
            'Microservices architecture',
            'High-volume processing'
          ]
        }
      ]
      
      setConnectors(mockConnectors)
      setSdks(mockSdks)
    } catch (error) {
      console.error('Error fetching marketplace data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchDocumentationContent = async () => {
    try {
      const response = await fetch('/api/documentation')
      const result = await response.json()
      
      if (result.success && result.sections) {
        const contentMap: {[key: string]: string} = {}
        result.sections.forEach((section: any) => {
          contentMap[section.id] = section.content
        })
        setDocumentationContent(contentMap)
      }
    } catch (error) {
      console.error('Error fetching documentation content:', error)
    }
  }

  const viewDocumentation = (sectionId: string) => {
    const content = documentationContent[sectionId]
    if (content) {
      // Get section title for the document
      const sectionTitles: {[key: string]: string} = {
        'view-guide': 'Getting Started Guide',
        'browse-api': 'API Reference',
        'start-building': 'Connector Development Guide',
        'learn-more': 'Framework Overview'
      }
      
      const title = sectionTitles[sectionId] || 'GOSRT Documentation'
      
      // Create a new window with the formatted documentation content
      const newWindow = window.open('', '_blank', 'width=1000,height=800,scrollbars=yes')
      if (newWindow) {
        newWindow.document.write(formatDocumentation(content, title))
        newWindow.document.close()
      }
    } else {
      alert('Documentation content not available. Please try again later.')
    }
  }

  const handleDownload = async (item: MarketplaceConnector | SDKPackage) => {
    try {
      if ('language' in item) {
        // SDK download - use the new SDK download API
        const language = item.language.toLowerCase()
        const filename = item.downloadUrl.split('/').pop() || `gosrt_sdk.${language === 'python' ? 'py' : language === 'javascript' ? 'js' : 'java'}`
        
        const response = await fetch(`/api/sdk-download?language=${language}&filename=${filename}`)
        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || 'Failed to download SDK')
        }
        
        // Create blob from response
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${item.name.replace(/\s+/g, '_')}_${item.version}.${language === 'python' ? 'py' : language === 'javascript' ? 'js' : 'java'}`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        
        // Update download count in state
        setSdks(prev => prev.map(sdk => 
          sdk.id === item.id 
            ? { ...sdk, downloadCount: (sdk.downloadCount || 0) + 1 }
            : sdk
        ))
      } else {
        // Connector download - create a package with all necessary files
        const packageData = {
          name: item.name,
          version: item.version,
          description: item.description,
          category: item.category,
          publisher: item.publisher,
          endpoints: item.endpoints,
          pricing: item.pricing,
          documentation: item.documentation,
          examples: item.examples,
          installDate: new Date().toISOString(),
          license: 'GOSRT Marketplace License'
        }
        
        // Create main connector file
        const connectorCode = `
// ${item.name} v${item.version}
// ${item.description}
// Generated by GOSRT Marketplace

class ${item.name.replace(/\s+/g, '')}Connector {
  constructor(config = {}) {
    this.config = {
      apiKey: config.apiKey || process.env.GOSRT_API_KEY,
      baseUrl: config.baseUrl || 'https://api.gosrt.systems/v1',
      ...config
    };
    this.endpoints = ${JSON.stringify(item.endpoints, null, 2)};
  }

  async initialize() {
    // Initialize connector
    console.log('${item.name} connector initialized');
    return true;
  }

  async connect() {
    // Connect to GOSRT system
    try {
      const response = await fetch(\`\${this.config.baseUrl}/health\`);
      return response.ok;
    } catch (error) {
      console.error('Connection failed:', error);
      return false;
    }
  }

  async execute(data) {
    // Execute connector logic
    return {
      success: true,
      data: data,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = ${item.name.replace(/\s+/g, '')}Connector;
// Export for ES6
export default ${item.name.replace(/\s+/g, '')}Connector;
        `
        
        // Create package.json
        const packageJson = {
          name: item.name.toLowerCase().replace(/\s+/g, '-'),
          version: item.version,
          description: item.description,
          main: 'index.js',
          scripts: {
            test: 'echo "Error: no test specified" && exit 1',
            start: 'node index.js'
          },
          keywords: [item.category.toLowerCase(), 'gosrt', 'connector'],
          author: item.publisher,
          license: 'MIT',
          dependencies: {
            'axios': '^1.6.0',
            'dotenv': '^16.3.0'
          }
        }
        
        // Create README
        const readme = `# ${item.name}

${item.description}

## Installation

\`\`\`bash
npm install ${packageJson.name}
\`\`\`

## Usage

\`\`\`javascript
const ${item.name.replace(/\s+/g, '')}Connector = require('${packageJson.name}');

const connector = new ${item.name.replace(/\s+/g, '')}Connector({
  apiKey: 'your-api-key'
});

// Initialize
await connector.initialize();

// Connect
const connected = await connector.connect();
if (connected) {
  console.log('Connected successfully');
}
\`\`\`

## API Endpoints

${item.endpoints.map(endpoint => `- \`${endpoint}\``).join('\n')}

## Examples

${item.examples.map(example => `- ${example}`).join('\n')}

## Documentation

For detailed documentation, visit: ${item.documentation}

## License

MIT License - see LICENSE file for details.
        `
        
        // Create a zip file (simplified as multiple files)
        const files = [
          { name: 'index.js', content: connectorCode },
          { name: 'package.json', content: JSON.stringify(packageJson, null, 2) },
          { name: 'README.md', content: readme }
        ]
        
        // Create a single JSON file containing all files (simplified approach)
        const packageDataWithFiles = {
          ...packageData,
          files: files,
          downloadInstructions: `Extract the files and run:\nnpm install\nnode index.js`
        }
        
        const blob = new Blob([JSON.stringify(packageDataWithFiles, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${item.name.replace(/\s+/g, '_')}_v${item.version}_package.json`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        
        // Update download count in state
        setConnectors(prev => prev.map(connector => 
          connector.id === item.id 
            ? { ...connector, downloads: connector.downloads + 1 }
            : connector
        ))
      }
    } catch (error) {
      console.error('Download failed:', error)
      alert(`Download failed for ${item.name}. Please try again.`)
    }
  }

  const handleConnectorSubmission = async (submission: any) => {
    try {
      const response = await fetch('/api/connector-submission', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'submit',
          submission: submission
        })
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || 'Submission failed')
      }

      // Refresh marketplace data to show the new connector
      await fetchMarketplaceData()
      
      return Promise.resolve()
    } catch (error) {
      console.error('Connector submission failed:', error)
      throw error
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'KYC': return 'text-blue-600 bg-blue-50'
      case 'Sanctions': return 'text-red-600 bg-red-50'
      case 'Chain Analytics': return 'text-purple-600 bg-purple-50'
      case 'Identity': return 'text-green-600 bg-green-50'
      case 'Compliance': return 'text-orange-600 bg-orange-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getPricingColor = (pricing: string) => {
    switch (pricing) {
      case 'free': return 'text-green-600 bg-green-50'
      case 'premium': return 'text-blue-600 bg-blue-50'
      case 'enterprise': return 'text-purple-600 bg-purple-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getLanguageColor = (language: string) => {
    switch (language) {
      case 'Python': return 'text-blue-600 bg-blue-50'
      case 'JavaScript': return 'text-yellow-600 bg-yellow-50'
      case 'Java': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const filteredConnectors = selectedCategory === 'all' 
    ? connectors 
    : connectors.filter(connector => connector.category === selectedCategory)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Store className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading marketplace...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Developer Marketplace</h2>
            <p className="text-muted-foreground">Certified connectors, SDKs, and integrations for GOSRT</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={() => setIsSubmissionModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Submit Connector
            </Button>
            <Badge variant="outline" className="px-3 py-1">
              <Store className="w-3 h-3 mr-1" />
              {connectors.length} Connectors
            </Badge>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Connectors</p>
                <p className="text-2xl font-bold">{connectors.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Certified</p>
                <p className="text-2xl font-bold">{connectors.filter(c => c.isCertified).length}</p>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Downloads</p>
                <p className="text-2xl font-bold">
                  {connectors.reduce((acc, c) => acc + c.downloads, 0).toLocaleString()}
                </p>
              </div>
              <Download className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-2xl font-bold">
                  {connectors.length > 0 ? (connectors.reduce((acc, c) => acc + c.rating, 0) / connectors.length).toFixed(1) : '0'}
                </p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="connectors" className="space-y-6">
        <TabsList>
          <TabsTrigger value="connectors">Marketplace Connectors</TabsTrigger>
          <TabsTrigger value="sdks">Developer SDKs</TabsTrigger>
          <TabsTrigger value="documentation">Documentation</TabsTrigger>
        </TabsList>

        <TabsContent value="connectors" className="space-y-4">
          {/* Category Filter */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filter by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedCategory === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory('all')}
                >
                  All ({connectors.length})
                </Button>
                {Array.from(new Set(connectors.map(c => c.category))).map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category} ({connectors.filter(c => c.category === category).length})
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Connectors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredConnectors.map((connector) => (
              <Card key={connector.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg">{connector.name}</CardTitle>
                    {connector.isCertified && (
                      <Badge variant="outline" className="text-xs">
                        <Shield className="w-3 h-3 mr-1" />
                        Certified
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className={getCategoryColor(connector.category)}>
                      {connector.category}
                    </Badge>
                    <Badge className={getPricingColor(connector.pricing)}>
                      {connector.pricing}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm mt-2">
                    {connector.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>{connector.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="h-4 w-4" />
                      <span>{connector.downloads.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium">Publisher</p>
                    <p className="text-sm text-muted-foreground">{connector.publisher}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium">Endpoints</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {connector.endpoints.slice(0, 2).map((endpoint, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {endpoint.split('/').pop()}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      v{connector.version} • Updated {new Date(connector.lastUpdated).toLocaleDateString()}
                    </span>
                    <Button 
                      size="sm" 
                      onClick={() => handleDownload(connector)}
                      className="flex items-center gap-1"
                    >
                      <Download className="h-3 w-3" />
                      Get
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sdks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Developer SDKs
              </CardTitle>
              <CardDescription>Official SDKs for integrating with GOSRT in your preferred language</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {sdks.map((sdk) => (
                  <Card key={sdk.language}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-semibold">{sdk.name}</h3>
                            <Badge className={getLanguageColor(sdk.language)}>
                              {sdk.language}
                            </Badge>
                            <Badge variant="outline">v{sdk.version}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{sdk.description}</p>
                        </div>
                        <Button onClick={() => handleDownload(sdk)}>
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium mb-2">Installation</h4>
                          <div className="bg-muted p-3 rounded-lg">
                            <code className="text-sm">{sdk.installation}</code>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2">Key Features</h4>
                          <ul className="text-sm space-y-1">
                            {sdk.features.map((feature, index) => (
                              <li key={index} className="flex items-center gap-2">
                                <CheckCircle className="h-3 w-3 text-green-600" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <h4 className="font-medium mb-2">Usage Examples</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                          {sdk.examples.map((example, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {example}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documentation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ExternalLink className="h-5 w-5" />
                Documentation & Resources
              </CardTitle>
              <CardDescription>Comprehensive documentation and getting started guides</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-2">Getting Started</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Quick start guides and tutorials for new developers
                    </p>
                    <Button variant="outline" size="sm" onClick={() => viewDocumentation('view-guide')}>
                      View Guide
                    </Button>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-2">API Reference</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Complete API documentation with examples
                    </p>
                    <Button variant="outline" size="sm" onClick={() => viewDocumentation('browse-api')}>
                      Browse API
                    </Button>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-2">Connector Development</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Build and certify your own marketplace connectors
                    </p>
                    <Button variant="outline" size="sm" onClick={() => viewDocumentation('start-building')}>
                      Start Building
                    </Button>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-2">Best Practices</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Security and compliance best practices
                    </p>
                    <Button variant="outline" size="sm" onClick={() => viewDocumentation('learn-more')}>
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </div>
              
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-blue-800">Developer Community</span>
                </div>
                <p className="text-sm text-blue-700 mb-3">
                  Join our developer community for support, discussions, and updates
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Join Discord
                  </Button>
                  <Button variant="outline" size="sm">
                    GitHub Discussions
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <ConnectorSubmissionModal
        isOpen={isSubmissionModalOpen}
        onClose={() => setIsSubmissionModalOpen(false)}
        onSubmit={handleConnectorSubmission}
      />
    </div>
  )
}