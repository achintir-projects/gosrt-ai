# GOSRT AI Standard: Decision Bundles

## Overview

Decision Bundles are the core output of the GOSRT AI Standard, representing cryptographically signed, explainable compliance decisions. Each bundle contains all necessary information to audit, verify, and reproduce a compliance decision in regulated industries.

## JSON Schema

### Core Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "GOSRT Decision Bundle",
  "description": "A cryptographically signed compliance decision bundle",
  "type": "object",
  "required": [
    "id",
    "source_rule",
    "explanation",
    "hash",
    "signature",
    "timestamp",
    "jurisdiction"
  ],
  "properties": {
    "id": {
      "type": "string",
      "description": "Unique identifier for the decision bundle (UUID v4)",
      "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"
    },
    "source_rule": {
      "type": "object",
      "description": "The compliance rule that generated this decision",
      "required": ["dsl_id", "rule_name", "rule_text"],
      "properties": {
        "dsl_id": {
          "type": "string",
          "description": "Identifier of the DSL rule in the knowledge base"
        },
        "rule_name": {
          "type": "string",
          "description": "Human-readable name of the rule"
        },
        "rule_text": {
          "type": "string",
          "description": "Full DSL rule text that was evaluated"
        },
        "regulation_reference": {
          "type": "string",
          "description": "Reference to the underlying regulation (e.g., 'FATF Recommendation 10')"
        }
      }
    },
    "explanation": {
      "type": "object",
      "description": "Human-readable explanation of the decision",
      "required": ["summary", "reasoning", "confidence"],
      "properties": {
        "summary": {
          "type": "string",
          "description": "Brief summary of the decision (1-2 sentences)"
        },
        "reasoning": {
          "type": "string",
          "description": "Detailed step-by-step reasoning behind the decision"
        },
        "confidence": {
          "type": "number",
          "description": "Confidence score (0.0 to 1.0)",
          "minimum": 0,
          "maximum": 1
        },
        "factors": {
          "type": "array",
          "description": "Key factors that influenced the decision",
          "items": {
            "type": "object",
            "properties": {
              "name": {"type": "string"},
              "value": {},
              "weight": {"type": "number"}
            }
          }
        }
      }
    },
    "hash": {
      "type": "string",
      "description": "SHA-256 hash of the decision payload (without signature)",
      "pattern": "^[0-9a-f]{64}$"
    },
    "signature": {
      "type": "object",
      "description": "Cryptographic signature of the decision",
      "required": ["algorithm", "public_key", "signature_value"],
      "properties": {
        "algorithm": {
          "type": "string",
          "enum": ["ECDSA", "Ed25519", "RSA"],
          "description": "Signature algorithm used"
        },
        "public_key": {
          "type": "string",
          "description": "Public key used for verification"
        },
        "signature_value": {
          "type": "string",
          "description": "Base64-encoded signature value"
        },
        "signer_identity": {
          "type": "object",
          "description": "Identity of the signing entity",
          "properties": {
            "entity_type": {"type": "string"},
            "entity_id": {"type": "string"},
            "regulatory_license": {"type": "string"}
          }
        }
      }
    },
    "zk_proof_ref": {
      "type": "string",
      "description": "Reference to zero-knowledge proof (if applicable)"
    },
    "timestamp": {
      "type": "string",
      "description": "ISO 8601 timestamp of the decision",
      "format": "date-time"
    },
    "jurisdiction": {
      "type": "object",
      "description": "Jurisdictional context of the decision",
      "required": ["country", "regulatory_body"],
      "properties": {
        "country": {
          "type": "string",
          "description": "ISO 3166-1 alpha-2 country code"
        },
        "regulatory_body": {
          "type": "string",
          "description": "Name of the regulatory authority"
        },
        "regional_jurisdiction": {
          "type": "string",
          "description": "State/province or regional jurisdiction"
        }
      }
    },
    "input_data": {
      "type": "object",
      "description": "Hashed or anonymized input data used for the decision",
      "properties": {
        "data_hash": {"type": "string"},
        "data_schema": {"type": "string"},
        "anonymization_method": {"type": "string"}
      }
    },
    "metadata": {
      "type": "object",
      "description": "Additional metadata about the decision",
      "properties": {
        "decision_version": {"type": "string"},
        "engine_version": {"type": "string"},
        "processing_time_ms": {"type": "number"},
        "audit_trail_ref": {"type": "string"}
      }
    }
  }
}
```

## Example Decision Bundles

### 1. Banking - AML Transaction Flag

```json
{
  "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "source_rule": {
    "dsl_id": "aml-001",
    "rule_name": "High Value Transaction Alert",
    "rule_text": "WHEN transaction.amount > 10000 AND transaction.country NOT IN ['US', 'CA', 'EU'] THEN FLAG as 'suspicious'",
    "regulation_reference": "FATF Recommendation 10"
  },
  "explanation": {
    "summary": "Transaction flagged as potentially suspicious due to high value and cross-border nature",
    "reasoning": "The transaction amount of $15,000 exceeds the $10,000 threshold. Additionally, the transaction originates from Nigeria (NG), which is not in the list of low-risk jurisdictions. This combination triggers the AML alert.",
    "confidence": 0.95,
    "factors": [
      {
        "name": "transaction_amount",
        "value": 15000,
        "weight": 0.7
      },
      {
        "name": "country_risk",
        "value": "NG",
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
  },
  "input_data": {
    "data_hash": "sha256:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    "data_schema": "Transaction_v1",
    "anonymization_method": "hash_with_salt"
  },
  "metadata": {
    "decision_version": "1.0",
    "engine_version": "GOSRT-1.1.0",
    "processing_time_ms": 45,
    "audit_trail_ref": "audit-2024-001"
  }
}
```

### 2. Payments - Cross-Border Transfer

```json
{
  "id": "b2c3d4e5-f6a7-8901-2345-67890abcdef1",
  "source_rule": {
    "dsl_id": "payments-001",
    "rule_name": "Cross-Border Transfer Limit",
    "rule_text": "WHEN transfer.type = 'cross_border' AND transfer.amount > 50000 THEN REQUIRE 'additional_verification'",
    "regulation_reference": "Payment Services Directive (PSD2)"
  },
  "explanation": {
    "summary": "Cross-border transfer requires additional verification due to high amount",
    "reasoning": "The transfer of €75,000 from Germany to Brazil exceeds the €50,000 threshold for cross-border transfers under PSD2 regulations. Additional verification of the beneficiary and purpose is required.",
    "confidence": 1.0,
    "factors": [
      {
        "name": "transfer_amount",
        "value": 75000,
        "weight": 0.8
      },
      {
        "name": "cross_border",
        "value": true,
        "weight": 0.2
      }
    ]
  },
  "hash": "b2c3d4e5f6a78901234567890abcdef1234567890abcdef1234567890abcdef1",
  "signature": {
    "algorithm": "Ed25519",
    "public_key": "ed25519:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    "signature_value": "signature_base64_encoded_value",
    "signer_identity": {
      "entity_type": "payment_service_provider",
      "entity_id": "PSP-EU-001",
      "regulatory_license": "EBA-PSP-001"
    }
  },
  "timestamp": "2025-10-15T15:45:30Z",
  "jurisdiction": {
    "country": "DE",
    "regulatory_body": "BaFin",
    "regional_jurisdiction": "Berlin"
  }
}
```

### 3. ESG - Green Loan Compliance

```json
{
  "id": "c3d4e5f6-a7b8-9012-3456-7890abcdef12",
  "source_rule": {
    "dsl_id": "esg-001",
    "rule_name": "Green Loan Taxonomy Alignment",
    "rule_text": "WHEN loan.purpose IN ['renewable_energy', 'energy_efficiency'] AND loan.carbon_intensity < 100g CO2/kWh THEN CERTIFY as 'green_loan'",
    "regulation_reference": "EU Taxonomy for Sustainable Activities"
  },
  "explanation": {
    "summary": "Loan qualifies as green loan under EU Taxonomy",
    "reasoning": "The loan is for solar panel installation (renewable energy) with a projected carbon intensity of 45g CO2/kWh, which is well below the 100g CO2/kWh threshold for renewable energy projects under the EU Taxonomy.",
    "confidence": 0.98,
    "factors": [
      {
        "name": "project_type",
        "value": "solar_panel_installation",
        "weight": 0.6
      },
      {
        "name": "carbon_intensity",
        "value": 45,
        "weight": 0.4
      }
    ]
  },
  "hash": "c3d4e5f6a7b8901234567890abcdef1234567890abcdef1234567890abcdef12",
  "signature": {
    "algorithm": "ECDSA",
    "public_key": "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE...",
    "signature_value": "MEUCIQD...",
    "signer_identity": {
      "entity_type": "financial_institution",
      "entity_id": "BANK-EU-002",
      "regulatory_license": "EBA-BANK-002"
    }
  },
  "timestamp": "2025-10-15T16:20:15Z",
  "jurisdiction": {
    "country": "FR",
    "regulatory_body": "ACPR",
    "regional_jurisdiction": "Paris"
  }
}
```

### 4. HealthTech - HIPAA PHI Disclosure

```json
{
  "id": "d4e5f6a7-b8c9-0123-4567-890abcdef123",
  "source_rule": {
    "dsl_id": "hipaa-001",
    "rule_name": "PHI Disclosure Authorization",
    "rule_text": "WHEN request.contains_phi = true AND request.has_consent = true AND request.purpose IN ['treatment', 'payment', 'healthcare_operations'] THEN ALLOW disclosure",
    "regulation_reference": "HIPAA Privacy Rule §164.508"
  },
  "explanation": {
    "summary": "PHI disclosure authorized for treatment purposes",
    "reasoning": "The request contains Protected Health Information (PHI) but has proper patient consent and the purpose is 'treatment', which is one of the allowed purposes under HIPAA Privacy Rule §164.508.",
    "confidence": 0.99,
    "factors": [
      {
        "name": "has_consent",
        "value": true,
        "weight": 0.5
      },
      {
        "name": "purpose",
        "value": "treatment",
        "weight": 0.3
      },
      {
        "name": "data_sensitivity",
        "value": "medium",
        "weight": 0.2
      }
    ]
  },
  "hash": "d4e5f6a7b8c901234567890abcdef1234567890abcdef1234567890abcdef123",
  "signature": {
    "algorithm": "RSA",
    "public_key": "-----BEGIN PUBLIC KEY-----\nMIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEA...",
    "signature_value": "rsa_signature_base64_encoded",
    "signer_identity": {
      "entity_type": "healthcare_provider",
      "entity_id": "HOSPITAL-US-001",
      "regulatory_license": "HIPAA-CERT-001"
    }
  },
  "timestamp": "2025-10-15T17:10:22Z",
  "jurisdiction": {
    "country": "US",
    "regulatory_body": "HHS",
    "regional_jurisdiction": "CA"
  }
}
```

## Verification Process

### 1. Signature Verification

```javascript
// Example verification process
async function verifyDecisionBundle(bundle) {
  // 1. Verify hash integrity
  const payload = { ...bundle };
  delete payload.signature;
  const computedHash = crypto.createHash('sha256')
    .update(JSON.stringify(payload))
    .digest('hex');
  
  if (computedHash !== bundle.hash) {
    throw new Error('Bundle integrity compromised - hash mismatch');
  }
  
  // 2. Verify cryptographic signature
  const isValid = await verifySignature(
    bundle.hash,
    bundle.signature.signature_value,
    bundle.signature.public_key,
    bundle.signature.algorithm
  );
  
  if (!isValid) {
    throw new Error('Invalid cryptographic signature');
  }
  
  // 3. Verify timestamp (within acceptable window)
  const timestamp = new Date(bundle.timestamp);
  const now = new Date();
  const timeDiff = Math.abs(now - timestamp);
  const maxAge = 24 * 60 * 60 * 1000; // 24 hours
  
  if (timeDiff > maxAge) {
    throw new Error('Decision bundle timestamp is too old');
  }
  
  return true;
}
```

### 2. Zero-Knowledge Proof Verification (if applicable)

```javascript
async function verifyZKProof(bundle) {
  if (!bundle.zk_proof_ref) {
    return true; // No ZK proof required
  }
  
  const proof = await fetchProof(bundle.zk_proof_ref);
  const isValid = await verifyProof(proof);
  
  return isValid;
}
```

## Best Practices

### 1. Bundle Creation

- **Unique IDs**: Always use UUID v4 for bundle IDs
- **Timestamps**: Use ISO 8601 format with UTC timezone
- **Hashing**: Include all relevant data in the hash computation
- **Signatures**: Use strong cryptographic algorithms (Ed25519 preferred)

### 2. Explanation Quality

- **Clarity**: Explanations should be understandable to both technical and non-technical audiences
- **Transparency**: Include all factors that influenced the decision
- **Confidence Scoring**: Be honest about confidence levels

### 3. Privacy Protection

- **Data Minimization**: Only include necessary information
- **Anonymization**: Use hashing or other anonymization techniques for sensitive data
- **Optional ZK Proofs**: Consider using zero-knowledge proofs for sensitive decisions

## Error Handling

### Common Errors

1. **Invalid Signature**: Bundle signature cannot be verified
2. **Hash Mismatch**: Bundle content has been tampered with
3. **Expired Timestamp**: Bundle is too old to be considered valid
4. **Missing Required Fields**: Bundle does not conform to schema
5. **Invalid Jurisdiction**: Jurisdiction codes or regulatory body names are invalid

### Error Response Format

```json
{
  "error": {
    "code": "INVALID_SIGNATURE",
    "message": "The cryptographic signature could not be verified",
    "details": {
      "algorithm": "ECDSA",
      "public_key": "-----BEGIN PUBLIC KEY-----...",
      "expected_hash": "a1b2c3d4e5f678901234567890abcdef1234567890abcdef1234567890abcdef",
      "actual_hash": "b2c3d4e5f6a78901234567890abcdef1234567890abcdef1234567890abcdef1"
    }
  }
}
```

## Version Compatibility

- **v1.0**: Basic decision bundles with signature and explanation
- **v1.1**: Added zero-knowledge proof references and enhanced metadata
- **v1.2**: Added input data hashing and anonymization support

## Future Enhancements

1. **Multi-signature Support**: Allow multiple signatories for complex decisions
2. **Conditional Signatures**: Signatures that are only valid under certain conditions
3. **Revocation Mechanism**: Ability to revoke compromised signatures
4. **Cross-Jurisdiction Bundles**: Support for decisions spanning multiple jurisdictions