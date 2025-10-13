# GOSRT AI Standard SDK Samples

This directory contains starter SDK stubs for implementing the GOSRT AI Standard in various programming languages. These samples provide a foundation for building compliant applications and can be extended based on specific requirements.

## Overview

The SDK samples demonstrate how to:
- Create and manage compliance rules
- Generate and verify decision bundles
- Implement zero-knowledge proofs
- Integrate with the federated risk exchange
- Handle regulatory compliance across jurisdictions

## Available SDKs

### 1. JavaScript/Node.js SDK
- **File**: `javascript/gosrt-sdk.js`
- **Language**: JavaScript/TypeScript
- **Runtime**: Node.js 16+
- **Features**: Complete GOSRT implementation with async/await support

### 2. Python SDK
- **File**: `python/gosrt_sdk.py`
- **Language**: Python 3.8+
- **Runtime**: Python 3.8+
- **Features**: Pythonic implementation with type hints

### 3. Java SDK
- **File**: `java/GOSRTClient.java`
- **Language**: Java
- **Runtime**: Java 11+
- **Features**: Enterprise-grade implementation with Spring Boot support

## Getting Started

### Prerequisites

- **JavaScript**: Node.js 16+ and npm
- **Python**: Python 3.8+ and pip
- **Java**: Java 11+ and Maven/Gradle

### Installation

#### JavaScript SDK
```bash
cd javascript
npm install
```

#### Python SDK
```bash
cd python
pip install -r requirements.txt
```

#### Java SDK
```bash
cd java
mvn compile
```

## SDK Architecture

### Core Components

1. **GOSRT Client**: Main client class for SDK operations
2. **Rule Engine**: DSL rule parsing and execution
3. **Decision Bundle**: Cryptographic decision bundle creation
4. **Verification Engine**: Signature and hash verification
5. **ZK Proof Engine**: Zero-knowledge proof operations
6. **Risk Exchange**: Federated risk signal exchange

### Class Hierarchy

```
GOSRTClient (Main Client)
├── RuleEngine
│   ├── DSLParser
│   └── RuleEvaluator
├── DecisionBundle
│   ├── BundleGenerator
│   └── BundleVerifier
├── ZKProofEngine
│   ├── ProofGenerator
│   └── ProofVerifier
└── RiskExchange
    ├── SignalGenerator
    └── SignalAggregator
```

## Usage Examples

### JavaScript SDK

```javascript
const { GOSRTClient } = require('./gosrt-sdk');

// Initialize client
const client = new GOSRTClient({
  apiKey: 'your-api-key',
  jurisdiction: 'US',
  environment: 'production'
});

// Create a compliance rule
const rule = await client.createRule({
  dsl: "WHEN transaction.amount > 10000 THEN FLAG as 'suspicious'",
  name: "High Value Transaction Alert",
  regulation: "FATF Recommendation 10"
});

// Process a transaction
const decision = await client.processTransaction({
  amount: 15000,
  currency: 'USD',
  customer: {
    id: 'customer-123',
    riskLevel: 'medium'
  }
});

// Generate decision bundle
const bundle = await client.createDecisionBundle({
  transaction: decision.transaction,
  rule: rule,
  explanation: {
    summary: 'High value transaction flagged',
    reasoning: 'Transaction exceeds $10,000 threshold'
  }
});

// Verify bundle
const isValid = await client.verifyDecisionBundle(bundle);
console.log('Bundle valid:', isValid);
```

### Python SDK

```python
from gosrt_sdk import GOSRTClient
import asyncio

async def main():
    # Initialize client
    client = GOSRTClient(
        api_key='your-api-key',
        jurisdiction='US',
        environment='production'
    )
    
    # Create a compliance rule
    rule = await client.create_rule({
        'dsl': "WHEN transaction.amount > 10000 THEN FLAG as 'suspicious'",
        'name': "High Value Transaction Alert",
        'regulation': "FATF Recommendation 10"
    })
    
    # Process a transaction
    decision = await client.process_transaction({
        'amount': 15000,
        'currency': 'USD',
        'customer': {
            'id': 'customer-123',
            'risk_level': 'medium'
        }
    })
    
    # Generate decision bundle
    bundle = await client.create_decision_bundle({
        'transaction': decision['transaction'],
        'rule': rule,
        'explanation': {
            'summary': 'High value transaction flagged',
            'reasoning': 'Transaction exceeds $10,000 threshold'
        }
    })
    
    # Verify bundle
    is_valid = await client.verify_decision_bundle(bundle)
    print(f'Bundle valid: {is_valid}')

if __name__ == '__main__':
    asyncio.run(main())
```

### Java SDK

```java
import com.gosrt.sdk.GOSRTClient;
import com.gosrt.sdk.models.*;
import java.util.concurrent.CompletableFuture;

public class GOSRTExample {
    public static void main(String[] args) {
        // Initialize client
        GOSRTClient client = new GOSRTClient.Builder()
            .apiKey("your-api-key")
            .jurisdiction("US")
            .environment("production")
            .build();
        
        // Create a compliance rule
        CompletableFuture<Rule> ruleFuture = client.createRule(new Rule.Builder()
            .dsl("WHEN transaction.amount > 10000 THEN FLAG as 'suspicious'")
            .name("High Value Transaction Alert")
            .regulation("FATF Recommendation 10")
            .build());
        
        // Process a transaction
        CompletableFuture<Decision> decisionFuture = client.processTransaction(new Transaction.Builder()
            .amount(15000)
            .currency("USD")
            .customer(new Customer.Builder()
                .id("customer-123")
                .riskLevel("medium")
                .build())
            .build());
        
        // Generate decision bundle
        CompletableFuture<DecisionBundle> bundleFuture = client.createDecisionBundle(new DecisionBundle.Builder()
            .transaction(decisionFuture.join().getTransaction())
            .rule(ruleFuture.join())
            .explanation(new Explanation.Builder()
                .summary("High value transaction flagged")
                .reasoning("Transaction exceeds $10,000 threshold")
                .build())
            .build());
        
        // Verify bundle
        CompletableFuture<Boolean> verificationFuture = client.verifyDecisionBundle(bundleFuture.join());
        
        System.out.println("Bundle valid: " + verificationFuture.join());
    }
}
```

## Advanced Features

### 1. Zero-Knowledge Proofs

#### JavaScript SDK
```javascript
// Generate ZK proof for privacy-preserving compliance
const zkProof = await client.generateZKProof({
  transaction: {
    amount: 15000,
    // Sensitive data will be hidden
  },
  rule: rule,
  proofType: 'groth16'
});

// Verify ZK proof without seeing sensitive data
const isValid = await client.verifyZKProof(zkProof);
```

#### Python SDK
```python
# Generate ZK proof
zk_proof = await client.generate_zk_proof({
    'transaction': {
        'amount': 15000,
        # Sensitive data will be hidden
    },
    'rule': rule,
    'proof_type': 'groth16'
})

# Verify ZK proof
is_valid = await client.verify_zk_proof(zk_proof)
```

#### Java SDK
```java
// Generate ZK proof
CompletableFuture<ZKProof> zkProofFuture = client.generateZKProof(new ZKProof.Builder()
    .transaction(new Transaction.Builder()
        .amount(15000)
        // Sensitive data will be hidden
        .build())
    .rule(ruleFuture.join())
    .proofType("groth16")
    .build());

// Verify ZK proof
CompletableFuture<Boolean> verificationFuture = client.verifyZKProof(zkProofFuture.join());
```

### 2. Federated Risk Exchange

#### JavaScript SDK
```javascript
// Generate risk signal
const riskSignal = await client.generateRiskSignal({
  pattern: 'high_value_cross_border',
  riskLevel: 'high',
  confidence: 0.85,
  data: {
    amountHash: 'sha256:123...',
    geographicRisk: 0.78,
    temporalAnomaly: true
  }
});

// Submit to federated risk exchange
const submission = await client.submitRiskSignal(riskSignal);

// Get aggregated risk intelligence
const intelligence = await client.getRiskIntelligence({
  riskLevel: 'high',
  category: 'aml',
  jurisdiction: 'US'
});
```

#### Python SDK
```python
# Generate risk signal
risk_signal = await client.generate_risk_signal({
    'pattern': 'high_value_cross_border',
    'risk_level': 'high',
    'confidence': 0.85,
    'data': {
        'amount_hash': 'sha256:123...',
        'geographic_risk': 0.78,
        'temporal_anomaly': True
    }
})

# Submit to federated risk exchange
submission = await client.submit_risk_signal(risk_signal)

# Get aggregated risk intelligence
intelligence = await client.get_risk_intelligence({
    'risk_level': 'high',
    'category': 'aml',
    'jurisdiction': 'US'
})
```

### 3. Regulatory Compliance

#### JavaScript SDK
```javascript
// Check regulatory compliance
const compliance = await client.checkRegulatoryCompliance({
  transaction: transaction,
  regulations: ['FATF', 'PSD2', 'GDPR'],
  jurisdiction: 'EU'
});

// Generate compliance report
const report = await client.generateComplianceReport({
  transactions: [transaction1, transaction2, transaction3],
  timeRange: {
    start: '2025-10-01',
    end: '2025-10-31',
  },
  jurisdiction: 'US'
});
```

#### Python SDK
```python
# Check regulatory compliance
compliance = await client.check_regulatory_compliance({
    'transaction': transaction,
    'regulations': ['FATF', 'PSD2', 'GDPR'],
    'jurisdiction': 'EU'
})

# Generate compliance report
report = await client.generate_compliance_report({
    'transactions': [transaction1, transaction2, transaction3],
    'time_range': {
        'start': '2025-10-01',
        'end': '2025-10-31',
    },
    'jurisdiction': 'US'
})
```

## Configuration

### JavaScript SDK Configuration

```javascript
const client = new GOSRTClient({
  // Required
  apiKey: 'your-api-key',
  
  // Optional
  jurisdiction: 'US',
  environment: 'production', // 'production', 'sandbox', 'development'
  timeout: 30000, // milliseconds
  retries: 3,
  
  // Advanced
  signatureAlgorithm: 'ECDSA',
  hashAlgorithm: 'sha256',
  zkProofSystem: 'groth16',
  
  // Logging
  logLevel: 'info', // 'debug', 'info', 'warn', 'error'
  logger: console.log
});
```

### Python SDK Configuration

```python
client = GOSRTClient(
    # Required
    api_key='your-api-key',
    
    # Optional
    jurisdiction='US',
    environment='production',  # 'production', 'sandbox', 'development'
    timeout=30,  # seconds
    retries=3,
    
    # Advanced
    signature_algorithm='ECDSA',
    hash_algorithm='sha256',
    zk_proof_system='groth16',
    
    # Logging
    log_level='info'  # 'debug', 'info', 'warning', 'error'
)
```

### Java SDK Configuration

```java
GOSRTClient client = new GOSRTClient.Builder()
    .apiKey("your-api-key")
    .jurisdiction("US")
    .environment("production") // "production", "sandbox", "development"
    .timeout(30000) // milliseconds
    .retries(3)
    .signatureAlgorithm("ECDSA")
    .hashAlgorithm("sha256")
    .zkProofSystem("groth16")
    .logLevel("info") // "debug", "info", "warn", "error"
    .build();
```

## Error Handling

### JavaScript SDK

```javascript
try {
  const decision = await client.processTransaction(transaction);
  console.log('Decision:', decision);
} catch (error) {
  if (error instanceof GOSRTValidationError) {
    console.error('Validation error:', error.details);
  } else if (error instanceof GOSRTNetworkError) {
    console.error('Network error:', error.message);
  } else if (error instanceof GOSRTAuthenticationError) {
    console.error('Authentication error:', error.message);
  } else {
    console.error('Unexpected error:', error);
  }
}
```

### Python SDK

```python
try:
    decision = await client.process_transaction(transaction)
    print('Decision:', decision)
except GOSRTValidationError as e:
    print(f'Validation error: {e.details}')
except GOSRTNetworkError as e:
    print(f'Network error: {e.message}')
except GOSRTAuthenticationError as e:
    print(f'Authentication error: {e.message}')
except Exception as e:
    print(f'Unexpected error: {e}')
```

### Java SDK

```java
try {
    Decision decision = client.processTransaction(transaction).join();
    System.out.println("Decision: " + decision);
} catch (GOSRTValidationError e) {
    System.err.println("Validation error: " + e.getDetails());
} catch (GOSRTNetworkException e) {
    System.err.println("Network error: " + e.getMessage());
} catch (GOSRTAuthenticationException e) {
    System.err.println("Authentication error: " + e.getMessage());
} catch (Exception e) {
    System.err.println("Unexpected error: " + e.getMessage());
}
```

## Testing

### JavaScript SDK Testing

```javascript
const { GOSRTClient } = require('./gosrt-sdk');

// Mock responses for testing
const mockClient = new GOSRTClient({
  apiKey: 'test-key',
  environment: 'test'
});

mockClient.mockResponse('processTransaction', {
  flagged: true,
  reason: 'High value transaction',
  confidence: 0.95
});

// Test transaction processing
async function testTransactionProcessing() {
  const transaction = {
    amount: 15000,
    currency: 'USD'
  };
  
  const decision = await mockClient.processTransaction(transaction);
  console.assert(decision.flagged === true, 'Transaction should be flagged');
  console.log('✅ Transaction processing test passed');
}

testTransactionProcessing();
```

### Python SDK Testing

```python
import asyncio
from gosrt_sdk import GOSRTClient
from unittest.mock import AsyncMock

async def test_transaction_processing():
    # Mock client for testing
    client = GOSRTClient(api_key='test-key', environment='test')
    
    # Mock response
    client.process_transaction = AsyncMock(return_value={
        'flagged': True,
        'reason': 'High value transaction',
        'confidence': 0.95
    })
    
    # Test transaction processing
    transaction = {
        'amount': 15000,
        'currency': 'USD'
    }
    
    decision = await client.process_transaction(transaction)
    assert decision['flagged'] == True, 'Transaction should be flagged'
    print('✅ Transaction processing test passed')

asyncio.run(test_transaction_processing())
```

### Java SDK Testing

```java
import com.gosrt.sdk.GOSRTClient;
import com.gosrt.sdk.models.*;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class GOSRTClientTest {
    
    @Test
    void testTransactionProcessing() {
        // Mock client
        GOSRTClient mockClient = mock(GOSRTClient.class);
        
        // Mock response
        Decision mockDecision = new Decision.Builder()
            .flagged(true)
            .reason("High value transaction")
            .confidence(0.95)
            .build();
        
        when(mockClient.processTransaction(any(Transaction.class)))
            .thenReturn(CompletableFuture.completedFuture(mockDecision));
        
        // Test transaction processing
        Transaction transaction = new Transaction.Builder()
            .amount(15000)
            .currency("USD")
            .build();
        
        Decision decision = mockClient.processTransaction(transaction).join();
        
        assertTrue(decision.isFlagged(), "Transaction should be flagged");
        System.out.println("✅ Transaction processing test passed");
    }
}
```

## Deployment

### JavaScript SDK Deployment

```bash
# Build for production
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Create package
npm pack
```

### Python SDK Deployment

```bash
# Install build dependencies
pip install build twine

# Build package
python -m build

# Run tests
python -m pytest

# Lint code
flake8 gosrt_sdk/

# Upload to PyPI
twine upload dist/*
```

### Java SDK Deployment

```bash
# Build with Maven
mvn clean package

# Run tests
mvn test

# Lint code
mvn checkstyle:check

# Install to local repository
mvn install

# Deploy to Maven Central
mvn deploy
```

## Contributing to SDKs

We welcome contributions to improve the SDKs! Please follow these guidelines:

1. **Follow Language Conventions**: Use idiomatic patterns for each language
2. **Add Tests**: Include comprehensive tests for new features
3. **Update Documentation**: Document new functionality
4. **Maintain Compatibility**: Ensure backward compatibility
5. **Performance**: Consider performance implications

### SDK Development Process

1. **Fork the repository**
2. **Create a feature branch**
3. **Implement the feature with tests**
4. **Update documentation**
5. **Submit a pull request**

## Support

For SDK-specific support:
- **JavaScript**: Check `javascript/README.md`
- **Python**: Check `python/README.md`
- **Java**: Check `java/README.md`

For general support:
- [Documentation](../)
- [Discord Community](https://discord.gg/gosrt-ai)
- [GitHub Issues](https://github.com/gosrt-ai-standard/gosrt-ai-standard/issues)

## License

All SDK samples are licensed under the Apache 2.0 License. See [LICENSE](../LICENSE.md) for details.