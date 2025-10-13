/**
 * GOSRT JavaScript SDK
 * Global OS for Regulatory Technology - JavaScript Client Library
 * 
 * This SDK provides JavaScript bindings for the GOSRT system including:
 * - Knowledge Object management
 * - DSL Rule compilation and execution
 * - Decision Bundle creation and verification
 * - Zero-knowledge proof operations
 * - Cross-domain workflow orchestration
 */

class GOSRTAPIError extends Error {
    constructor(message) {
        super(message);
        this.name = 'GOSRTAPIError';
    }
}

class GOSRTClient {
    constructor(baseUrl = 'http://localhost:3000', apiKey = null) {
        this.baseUrl = baseUrl.replace(/\/$/, '');
        this.apiKey = apiKey;
        this.defaultHeaders = {
            'Content-Type': 'application/json'
        };
        
        if (apiKey) {
            this.defaultHeaders['Authorization'] = `Bearer ${apiKey}`;
        }
    }
    
    async _makeRequest(method, endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const config = {
            method,
            headers: { ...this.defaultHeaders, ...(options.headers || {}) }
        };
        
        if (options.body && method !== 'GET') {
            config.body = JSON.stringify(options.body);
        }
        
        if (options.params) {
            const params = new URLSearchParams(options.params);
            url += `?${params.toString()}`;
        }
        
        const response = await fetch(url, config);
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new GOSRTAPIError(`API request failed: ${response.status} - ${errorText}`);
        }
        
        return await response.json();
    }
    
    // Knowledge Object Operations
    async getKnowledgeObjects(filters = {}) {
        const response = await this._makeRequest('GET', '/api/airtable', {
            params: filters
        });
        
        if (response.success) {
            return response.data.knowledgeObjects;
        } else {
            throw new GOSRTAPIError(`Failed to fetch knowledge objects: ${response.error}`);
        }
    }
    
    async compileKOToDSL(knowledgeObject) {
        const response = await this._makeRequest('POST', '/api/ko-to-dsl', {
            body: { ko: knowledgeObject }
        });
        
        if (response.success) {
            return response.dslRule;
        } else {
            throw new GOSRTAPIError(`Failed to compile KO to DSL: ${response.error}`);
        }
    }
    
    // Decision Bundle Operations
    async createDecisionBundle(dslRule, knowledgeObject) {
        const response = await this._makeRequest('POST', '/api/create-bundle', {
            body: {
                dslRule: dslRule,
                knowledgeObject: knowledgeObject
            }
        });
        
        if (response.success) {
            return response.bundle;
        } else {
            throw new GOSRTAPIError(`Failed to create decision bundle: ${response.error}`);
        }
    }
    
    async verifyBundleSignature(bundle) {
        if (!bundle.digital_signature) {
            return false;
        }
        
        // In a real implementation, this would verify the cryptographic signature
        // For demo purposes, we'll check if the signature starts with "sig_"
        return bundle.digital_signature.startsWith('sig_');
    }
    
    // Zero-Knowledge Proof Operations
    async generateZKProof(bundleId, ruleName, complianceCheck, inputs = {}) {
        const response = await this._makeRequest('POST', '/api/zk/proof', {
            body: {
                bundleId,
                ruleName,
                complianceCheck,
                inputs
            }
        });
        
        if (response.success) {
            return {
                id: `proof_${bundleId}_${Date.now()}`,
                bundleId,
                ruleName,
                proof: response.proof,
                verificationKey: response.verificationKey,
                timestamp: new Date().toISOString(),
                isValid: true
            };
        } else {
            throw new GOSRTAPIError(`Failed to generate ZK proof: ${response.error}`);
        }
    }
    
    async verifyZKProof(proofId) {
        const response = await this._makeRequest('GET', '/api/zk/proof', {
            params: { proofId }
        });
        
        if (response.success) {
            return response.isValid;
        } else {
            throw new GOSRTAPIError(`Failed to verify ZK proof: ${response.error}`);
        }
    }
    
    // Regulatory Feed Operations
    async getRegulatoryFeeds(filters = {}) {
        const response = await this._makeRequest('GET', '/api/regulatory-fetcher', {
            params: filters
        });
        
        if (response.success) {
            return response.feeds;
        } else {
            throw new GOSRTAPIError(`Failed to fetch regulatory feeds: ${response.error}`);
        }
    }
    
    async syncRegulatoryFeed(feedId) {
        const response = await this._makeRequest('POST', '/api/regulatory-fetcher', {
            body: { action: 'sync', feedId }
        });
        
        if (response.success) {
            return response;
        } else {
            throw new GOSRTAPIError(`Failed to sync regulatory feed: ${response.error}`);
        }
    }
    
    // Workflow Operations
    async executeWorkflow(workflowId) {
        const response = await this._makeRequest('POST', '/api/workflows/execute', {
            body: { workflowId }
        });
        
        if (response.success) {
            return response;
        } else {
            throw new GOSRTAPIError(`Failed to execute workflow: ${response.error}`);
        }
    }
    
    // Utility Methods
    async calculateHash(data) {
        const encoder = new TextEncoder();
        const dataBuffer = encoder.encode(typeof data === 'string' ? data : JSON.stringify(data));
        const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex;
    }
    
    async validateBundleIntegrity(bundle) {
        // Check required fields
        const requiredFields = ['bundle_id', 'tenant_id', 'jurisdiction', 'agent_type'];
        for (const field of requiredFields) {
            if (!bundle[field]) {
                return false;
            }
        }
        
        // Verify digital signature if present
        if (bundle.digital_signature) {
            return await this.verifyBundleSignature(bundle);
        }
        
        return true;
    }
}

// Marketplace Connectors
class MarketplaceConnector {
    constructor(client) {
        this.client = client;
        this.connectors = new Map();
    }
    
    async registerConnector(name, config) {
        this.connectors.set(name, config);
        console.log(`Registered marketplace connector: ${name}`);
    }
    
    async getConnector(name) {
        return this.connectors.get(name);
    }
    
    async listConnectors() {
        return Array.from(this.connectors.keys());
    }
}

// Pre-built Marketplace Connectors
const KYCConnector = {
    name: 'KYC_Service',
    version: '1.0.0',
    description: 'Know Your Customer verification service',
    endpoints: {
        verify: '/api/kyc/verify',
        status: '/api/kyc/status'
    },
    async verify(customerData) {
        // Mock KYC verification
        return {
            verified: true,
            riskLevel: 'low',
            timestamp: new Date().toISOString()
        };
    }
};

const SanctionsConnector = {
    name: 'Sanctions_Screening',
    version: '1.0.0',
    description: 'Sanctions screening and watchlist checking',
    endpoints: {
        screen: '/api/sanctions/screen',
        update: '/api/sanctions/update'
    },
    async screen(entityData) {
        // Mock sanctions screening
        return {
            isSanctioned: false,
            matches: [],
            timestamp: new Date().toISOString()
        };
    }
};

const ChainAnalyticsConnector = {
    name: 'Chain_Analytics',
    version: '1.0.0',
    description: 'Blockchain analytics and transaction monitoring',
    endpoints: {
        analyze: '/api/chain/analyze',
        monitor: '/api/chain/monitor'
    },
    async analyze(transactionData) {
        // Mock chain analytics
        return {
            riskScore: 0.15,
            alerts: [],
            timestamp: new Date().toISOString()
        };
    }
};

// Convenience functions
function createClient(baseUrl = 'http://localhost:3000', apiKey = null) {
    return new GOSRTClient(baseUrl, apiKey);
}

function createMarketplace(client) {
    const marketplace = new MarketplaceConnector(client);
    
    // Register default connectors
    marketplace.registerConnector('kyc', KYCConnector);
    marketplace.registerConnector('sanctions', SanctionsConnector);
    marketplace.registerConnector('chain', ChainAnalyticsConnector);
    
    return marketplace;
}

// Export for Node.js and browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GOSRTClient,
        GOSRTAPIError,
        MarketplaceConnector,
        KYCConnector,
        SanctionsConnector,
        ChainAnalyticsConnector,
        createClient,
        createMarketplace
    };
} else if (typeof window !== 'undefined') {
    window.GOSRT = {
        Client: GOSRTClient,
        APIError: GOSRTAPIError,
        Marketplace: MarketplaceConnector,
        createClient,
        createMarketplace
    };
}

// Example usage
/*
async function example() {
    try {
        // Initialize client
        const client = createClient();
        const marketplace = createMarketplace(client);
        
        // Get knowledge objects
        const kos = await client.getKnowledgeObjects();
        console.log(`Found ${kos.length} knowledge objects`);
        
        if (kos.length > 0) {
            // Compile first KO to DSL
            const dslRule = await client.compileKOToDSL(kos[0]);
            console.log(`Compiled DSL rule: ${dslRule.name}`);
            
            // Create decision bundle
            const bundle = await client.createDecisionBundle(dslRule, kos[0]);
            console.log(`Created decision bundle: ${bundle.bundle_id}`);
            
            // Generate ZK proof
            const proof = await client.generateZKProof(
                bundle.bundle_id,
                dslRule.name,
                'AML_CHECK',
                { amount: 1500, jurisdiction: 'EU' }
            );
            console.log(`Generated ZK proof: ${proof.id}`);
            
            // Use marketplace connector
            const kycConnector = await marketplace.getConnector('kyc');
            const kycResult = await kycConnector.verify({
                customerId: '12345',
                name: 'John Doe'
            });
            console.log('KYC Result:', kycResult);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// Run example if called directly
if (typeof process !== 'undefined' && process.argv && process.argv[1] === __filename) {
    example();
}
*/