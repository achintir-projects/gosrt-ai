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

console.log('Decision Bundle:');
console.log(JSON.stringify(decisionBundle, null, 2));

// Save to file
const fs = require('fs');
fs.writeFileSync('decision-bundle.json', JSON.stringify(decisionBundle, null, 2));
console.log('\nDecision bundle saved to decision-bundle.json');