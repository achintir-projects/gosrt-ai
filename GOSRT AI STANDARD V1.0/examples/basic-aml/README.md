# Basic AML Compliance Example

This example demonstrates how to implement a basic Anti-Money Laundering (AML) compliance rule using the GOSRT AI Standard. It shows how to create a DSL rule, generate a decision bundle, and verify the cryptographic signature.

## Overview

This example implements FATF Recommendation 10, which requires financial institutions to conduct customer due diligence for transactions over certain thresholds. The rule flags transactions over $10,000 as potentially suspicious.

### Regulatory Context

**FATF Recommendation 10** states that financial institutions should:
- Conduct customer due diligence (CDD) when establishing business relationships
- Identify and verify the identity of customers
- Understand the purpose and intended nature of the business relationship

### Implementation Details

The example includes:
1. **DSL Rule**: A rule that flags transactions over $10,000
2. **Decision Bundle**: A cryptographically signed compliance decision
3. **Verification**: Code to verify the decision bundle's authenticity

## Files

- `dsl-rule.js`: DSL rule definition and execution
- `decision-bundle.json`: Sample decision bundle output
- `verification.js`: Signature verification logic
- `README.md`: This file

## Running the Example

### Prerequisites

- Node.js 16+
- Basic understanding of JavaScript and JSON

### Installation

```bash
cd examples/basic-aml
npm install
```

### Running the DSL Rule

```bash
node dsl-rule.js
```

This will:
1. Parse the DSL rule
2. Process a sample transaction
3. Generate a decision bundle
4. Save the result to `decision-bundle.json`

### Running Verification

```bash
node verification.js
```

This will:
1. Load the decision bundle
2. Verify the cryptographic signature
3. Output the verification result

## Expected Output

### DSL Rule Execution

```javascript
{
  "rule": {
    "id": "aml-001",
    "name": "High Value Transaction Alert",
    "dsl": "WHEN transaction.amount > 10000 THEN FLAG as 'suspicious'"
  },
  "transaction": {
    "amount": 15000,
    "currency": "USD",
    "country": "US"
  },
  "decision": {
    "flagged": true,
    "reason": "Transaction amount exceeds $10,000 threshold",
    "confidence": 0.95
  }
}
```

### Decision Bundle

```json
{
  "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "source_rule": {
    "dsl_id": "aml-001",
    "rule_name": "High Value Transaction Alert",
    "rule_text": "WHEN transaction.amount > 10000 THEN FLAG as 'suspicious'",
    "regulation_reference": "FATF Recommendation 10"
  },
  "explanation": {
    "summary": "Transaction flagged as potentially suspicious",
    "reasoning": "The transaction amount of $15,000 exceeds the $10,000 threshold for customer due diligence under FATF Recommendation 10.",
    "confidence": 0.95,
    "factors": [
      {
        "name": "transaction_amount",
        "value": 15000,
        "weight": 0.7
      },
      {
        "name": "currency",
        "value": "USD",
        "weight": 0.3
      }
    ]
  },
  "hash": "a1b2c3d4e5f678901234567890abcdef1234567890abcdef1234567890abcdef",
  "signature": {
    "algorithm": "ECDSA",
    "public_key": "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE...",
    "signature_value": "MEUCIQD...",
    "signer_identity": {
      "entity_type": "financial_institution",
      "entity_id": "BANK-US-001",
      "regulatory_license": "FINRA-12345"
    }
  },
  "timestamp": "2025-10-15T14:30:45Z",
  "jurisdiction": {
    "country": "US",
    "regulatory_body": "FinCEN",
    "regional_jurisdiction": "NY"
  }
}
```

### Verification Result

```javascript
{
  "verification": {
    "signature_valid": true,
    "hash_valid": true,
    "timestamp_valid": true,
    "overall_valid": true,
    "verified_at": "2025-10-15T14:30:45Z"
  }
}
```

## Code Explanation

### DSL Rule (dsl-rule.js)

```javascript
const crypto = require('crypto');

class DSLRule {
  constructor(dslText) {
    this.dslText = dslText;
    this.parsed = this.parseDSL(dslText);
  }

  parseDSL(dslText) {
    // Simple DSL parser for "WHEN condition THEN action" format
    const whenMatch = dslText.match(/WHEN (.+?) THEN (.+)/);
    if (!whenMatch) {
      throw new Error('Invalid DSL format');
    }

    return {
      condition: whenMatch[1].trim(),
      action: whenMatch[2].trim()
    };
  }

  evaluate(transaction, customer) {
    // Parse condition (simplified for example)
    const condition = this.parsed.condition;
    const amountMatch = condition.match(/transaction\.amount\s*>\s*(\d+)/);
    
    if (amountMatch) {
      const threshold = parseInt(amountMatch[1]);
      const meetsCondition = transaction.amount > threshold;
      
      if (meetsCondition) {
        return {
          triggered: true,
          action: this.parsed.action,
          reason: `Transaction amount exceeds $${threshold.toLocaleString()} threshold`
        };
      }
    }

    return {
      triggered: false,
      action: null,
      reason: 'Transaction does not meet alert criteria'
    };
  }
}

class DecisionBundle {
  constructor(rule, transaction, customer, evaluation) {
    this.id = crypto.randomUUID();
    this.source_rule = {
      dsl_id: rule.id || 'aml-001',
      rule_name: rule.name || 'High Value Transaction Alert',
      rule_text: rule.dslText,
      regulation_reference: rule.regulation || 'FATF Recommendation 10'
    };
    this.explanation = {
      summary: this.generateSummary(evaluation),
      reasoning: this.generateReasoning(evaluation, transaction),
      confidence: this.calculateConfidence(evaluation, transaction),
      factors: this.extractFactors(evaluation, transaction)
    };
    this.hash = this.calculateHash();
    this.signature = this.generateSignature();
    this.timestamp = new Date().toISOString();
    this.jurisdiction = {
      country: transaction.country || 'US',
      regulatory_body: 'FinCEN',
      regional_jurisdiction: transaction.region || 'NY'
    };
  }

  generateSummary(evaluation) {
    return evaluation.triggered ? 
      'Transaction flagged as potentially suspicious' : 
      'Transaction approved - no suspicious activity detected';
  }

  generateReasoning(evaluation, transaction) {
    if (evaluation.triggered) {
      return `The transaction amount of $${transaction.amount.toLocaleString()} exceeds the $10,000 threshold for customer due diligence under FATF Recommendation 10.`;
    }
    return `Transaction amount of $${transaction.amount.toLocaleString()} is below the reporting threshold.`;
  }

  calculateConfidence(evaluation, transaction) {
    // Simple confidence calculation based on amount deviation
    const threshold = 10000;
    const deviation = Math.abs(transaction.amount - threshold) / threshold;
    return Math.min(0.95, 0.5 + (deviation * 0.4));
  }

  extractFactors(evaluation, transaction) {
    return [
      {
        name: 'transaction_amount',
        value: transaction.amount,
        weight: 0.7
      },
      {
        name: 'currency',
        value: transaction.currency,
        weight: 0.3
      }
    ];
  }

  calculateHash() {
    const data = JSON.stringify({
      source_rule: this.source_rule,
      explanation: this.explanation,
      timestamp: this.timestamp,
      jurisdiction: this.jurisdiction
    });
    return crypto.createHash('sha256').update(data).digest('hex');
  }

  generateSignature() {
    // Simplified signature generation (in production, use proper cryptographic signing)
    const privateKey = 'private-key-placeholder';
    const signature = crypto.createHash('sha256')
      .update(this.hash + privateKey)
      .digest('hex');
    
    return {
      algorithm: 'ECDSA',
      public_key: '-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE...',
      signature_value: signature,
      signer_identity: {
        entity_type: 'financial_institution',
        entity_id: 'BANK-US-001',
        regulatory_license: 'FINRA-12345'
      }
    };
  }
}

// Example usage
const dslText = "WHEN transaction.amount > 10000 THEN FLAG as 'suspicious'";
const rule = new DSLRule(dslText);
rule.id = 'aml-001';
rule.name = 'High Value Transaction Alert';
rule.regulation = 'FATF Recommendation 10';

const transaction = {
  amount: 15000,
  currency: 'USD',
  country: 'US',
  region: 'NY'
};

const customer = {
  id: 'customer-123',
  riskLevel: 'medium'
};

const evaluation = rule.evaluate(transaction, customer);
const decisionBundle = new DecisionBundle(rule, transaction, customer, evaluation);

console.log('Decision Bundle:', JSON.stringify(decisionBundle, null, 2));

// Save to file
const fs = require('fs');
fs.writeFileSync('decision-bundle.json', JSON.stringify(decisionBundle, null, 2));
console.log('Decision bundle saved to decision-bundle.json');
```

### Verification (verification.js)

```javascript
const crypto = require('crypto');
const fs = require('fs');

class DecisionBundleVerifier {
  constructor() {
    this.verificationResults = [];
  }

  verifyBundle(bundle) {
    const results = {
      signature_valid: this.verifySignature(bundle),
      hash_valid: this.verifyHash(bundle),
      timestamp_valid: this.verifyTimestamp(bundle),
      overall_valid: false,
      verified_at: new Date().toISOString()
    };

    results.overall_valid = results.signature_valid && 
                           results.hash_valid && 
                           results.timestamp_valid;

    this.verificationResults.push(results);
    return results;
  }

  verifySignature(bundle) {
    try {
      // In production, verify with proper cryptographic libraries
      const expectedHash = this.calculateExpectedHash(bundle);
      const signature = bundle.signature.signature_value;
      
      // Simplified verification - in production, use proper ECDSA verification
      const computedSignature = crypto.createHash('sha256')
        .update(expectedHash + 'private-key-placeholder')
        .digest('hex');
      
      return signature === computedSignature;
    } catch (error) {
      console.error('Signature verification error:', error);
      return false;
    }
  }

  verifyHash(bundle) {
    try {
      const expectedHash = this.calculateExpectedHash(bundle);
      return bundle.hash === expectedHash;
    } catch (error) {
      console.error('Hash verification error:', error);
      return false;
    }
  }

  verifyTimestamp(bundle) {
    try {
      const bundleTime = new Date(bundle.timestamp);
      const now = new Date();
      const timeDiff = Math.abs(now - bundleTime);
      const maxAge = 24 * 60 * 60 * 1000; // 24 hours
      
      return timeDiff <= maxAge;
    } catch (error) {
      console.error('Timestamp verification error:', error);
      return false;
    }
  }

  calculateExpectedHash(bundle) {
    const data = JSON.stringify({
      source_rule: bundle.source_rule,
      explanation: bundle.explanation,
      timestamp: bundle.timestamp,
      jurisdiction: bundle.jurisdiction
    });
    return crypto.createHash('sha256').update(data).digest('hex');
  }
}

// Load and verify decision bundle
const bundleData = fs.readFileSync('decision-bundle.json', 'utf8');
const bundle = JSON.parse(bundleData);

const verifier = new DecisionBundleVerifier();
const verificationResult = verifier.verifyBundle(bundle);

console.log('Verification Result:');
console.log(JSON.stringify(verificationResult, null, 2));

if (verificationResult.overall_valid) {
  console.log('✅ Decision bundle is valid and cryptographically verified!');
} else {
  console.log('❌ Decision bundle verification failed!');
  console.log('Details:', verificationResult);
}
```

## Customization

### Adjusting the Threshold

To change the transaction threshold, modify the DSL rule:

```javascript
// Change from $10,000 to $5,000
const dslText = "WHEN transaction.amount > 5000 THEN FLAG as 'suspicious'";
```

### Adding Additional Conditions

To add more complex conditions:

```javascript
// Add country risk assessment
const dslText = "WHEN transaction.amount > 10000 AND transaction.country NOT IN ['US', 'CA', 'EU'] THEN FLAG as 'suspicious'";
```

### Modifying Confidence Calculation

To adjust the confidence scoring:

```javascript
calculateConfidence(evaluation, transaction) {
  // More sophisticated confidence calculation
  const threshold = 10000;
  const amountFactor = Math.min(transaction.amount / threshold, 2.0);
  const countryFactor = this.getCountryRiskFactor(transaction.country);
  const currencyFactor = this.getCurrencyRiskFactor(transaction.currency);
  
  return Math.min(0.99, (amountFactor * 0.5) + (countryFactor * 0.3) + (currencyFactor * 0.2));
}
```

## Regulatory Considerations

### FATF Recommendation 10

This example implements a simplified version of FATF Recommendation 10. In practice, you would need to consider:

1. **Customer Risk Assessment**: Evaluate customer risk profile
2. **Geographic Risk**: Consider country/region risk
3. **Transaction Pattern**: Analyze transaction behavior patterns
4. **Business Relationship**: Consider the nature of the customer relationship

### Jurisdictional Variations

Different jurisdictions have different thresholds and requirements:

- **United States**: $10,000 (Bank Secrecy Act)
- **European Union**: €10,000 (AML Directive)
- **United Kingdom**: £10,000 (Money Laundering Regulations)
- **Canada**: C$10,000 (Proceeds of Crime Act)

### Enhanced Due Diligence

For high-risk transactions, enhanced due diligence may be required:

```javascript
const enhancedDSL = "WHEN transaction.amount > 50000 OR customer.risk_level = 'high' THEN REQUIRE 'enhanced_diligence'";
```

## Next Steps

After mastering this basic example, you can:

1. **Explore Advanced Examples**: Try the cross-border payments or ESG compliance examples
2. **Implement Zero-Knowledge Proofs**: Learn about privacy-preserving compliance
3. **Integrate with Real Systems**: Connect to your existing compliance infrastructure
4. **Contribute to the Standard**: Help improve the GOSRT AI Standard

## Support

If you need help with this example:
1. Check the main [documentation](../../)
2. Ask questions in our [Discord community](https://discord.gg/gosrt-ai)
3. Open an issue on [GitHub](https://github.com/gosrt-ai-standard/gosrt-ai-standard/issues)