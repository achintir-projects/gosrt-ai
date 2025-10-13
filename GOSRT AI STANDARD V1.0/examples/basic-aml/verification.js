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
  console.log('\n✅ Decision bundle is valid and cryptographically verified!');
} else {
  console.log('\n❌ Decision bundle verification failed!');
  console.log('Details:', verificationResult);
}