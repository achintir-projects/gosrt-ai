# GOSRT AI STANDARD V1.0 - API Reference

## Table of Contents
1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Base URLs](#base-urls)
4. [Common Response Formats](#common-response-formats)
5. [Error Handling](#error-handling)
6. [API Endpoints](#api-endpoints)
   - [Decision Engine APIs](#decision-engine-apis)
   - [Explainability APIs](#explainability-apis)
   - [Compliance APIs](#compliance-apis)
   - [Audit APIs](#audit-apis)
   - [Knowledge APIs](#knowledge-apis)
7. [Data Models](#data-models)
8. [Rate Limiting](#rate-limiting)
9. [Webhooks](#webhooks)
10. [SDK Integration](#sdk-integration)

---

## Overview

The GOSRT AI Standard V1.0 API provides programmatic access to all GOSRT AI system capabilities. This reference documents all available endpoints, request/response formats, and integration patterns.

### Key Features
- **RESTful Architecture**: Standard HTTP methods and status codes
- **JSON Format**: All requests and responses use JSON
- **Versioned APIs**: Semantic versioning for backward compatibility
- **Comprehensive Documentation**: OpenAPI/Swagger specification available
- **Security First**: Enterprise-grade security and authentication

---

## Authentication

### API Key Authentication

All API requests must include authentication credentials:

```http
Authorization: Bearer your-api-key-here
```

#### Obtaining API Keys
1. Register with GOSRT Standards Authority
2. Complete compliance verification
3. Receive API keys for your organization
4. Implement secure key management

#### Key Security Requirements
- **Storage**: Store keys in secure, encrypted storage
- **Transmission**: Use HTTPS/TLS for all API calls
- **Rotation**: Regular key rotation (minimum 90 days)
- **Revocation**: Immediate revocation capability for compromised keys

### OAuth 2.0 Integration

For enterprise applications, OAuth 2.0 is supported:

```http
POST /oauth/token
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials&client_id=your-client-id&client_secret=your-client-secret
```

---

## Base URLs

### Production Environment
```
https://api.gosrt-ai-standard.org/v1
```

### Sandbox Environment
```
https://sandbox.gosrt-ai-standard.org/v1
```

### Development Environment
```
https://dev.gosrt-ai-standard.org/v1
```

---

## Common Response Formats

### Success Response

```json
{
  "success": true,
  "data": {
    // Response data specific to endpoint
  },
  "metadata": {
    "timestamp": "2025-09-27T21:30:00Z",
    "requestId": "req_123456789",
    "version": "1.0.0",
    "processingTime": 45
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data provided",
    "details": [
      {
        "field": "customer.email",
        "issue": "Invalid email format"
      }
    ]
  },
  "metadata": {
    "timestamp": "2025-09-27T21:30:00Z",
    "requestId": "req_123456789"
  }
}
```

---

## Error Handling

### HTTP Status Codes

| Status Code | Category | Description |
|-------------|----------|-------------|
| 200 | Success | Request completed successfully |
| 201 | Created | Resource created successfully |
| 400 | Client Error | Invalid request parameters |
| 401 | Unauthorized | Authentication failed |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 422 | Validation Error | Request data validation failed |
| 429 | Rate Limited | Too many requests |
| 500 | Server Error | Internal server error |
| 503 | Service Unavailable | Service temporarily unavailable |

### Error Codes

| Error Code | HTTP Status | Description |
|------------|-------------|-------------|
| `AUTH_REQUIRED` | 401 | Authentication credentials required |
| `AUTH_INVALID` | 401 | Invalid authentication credentials |
| `PERMISSION_DENIED` | 403 | Insufficient permissions for requested action |
| `RESOURCE_NOT_FOUND` | 404 | Requested resource not found |
| `VALIDATION_ERROR` | 422 | Request data failed validation |
| `RATE_LIMIT_EXCEEDED` | 429 | API rate limit exceeded |
| `SERVICE_UNAVAILABLE` | 503 | Service temporarily unavailable |
| `INTERNAL_ERROR` | 500 | Internal server error |

---

## API Endpoints

### Decision Engine APIs

#### Make Decision

Process input data and return a regulatory compliance decision.

```http
POST /decisions/make
Content-Type: application/json
Authorization: Bearer your-api-key

{
  "inputData": {
    "customer": {
      "id": "cust_12345",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "country": "US"
    },
    "transaction": {
      "id": "txn_67890",
      "amount": 1500.00,
      "currency": "USD",
      "timestamp": "2025-09-27T21:30:00Z"
    }
  },
  "jurisdiction": "US",
  "decisionType": "AML_RISK_ASSESSMENT",
  "explanationLevel": "DETAILED"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "decisionId": "dec_123456789",
    "decision": {
      "outcome": "APPROVE",
      "confidence": 0.92,
      "riskLevel": "LOW"
    },
    "explanation": {
      "reasoning": "Customer has established history with low risk profile. Transaction amount within normal patterns.",
      "factors": [
        {
          "name": "Customer History",
          "value": "POSITIVE",
          "weight": 0.4,
          "description": "Customer has 5-year history with no compliance issues"
        },
        {
          "name": "Transaction Amount",
          "value": "NORMAL",
          "weight": 0.3,
          "description": "Amount within customer's typical transaction range"
        }
      ],
      "regulatoryBasis": [
        {
          "jurisdiction": "US",
          "regulation": "BSA/AML",
          "section": "Customer Risk Assessment"
        }
      ]
    },
    "regulatoryFlags": [],
    "auditTrail": {
      "decisionId": "dec_123456789",
      "timestamp": "2025-09-27T21:30:00Z",
      "processingTime": 125
    }
  }
}
```

#### Batch Decisions

Process multiple decisions in a single request.

```http
POST /decisions/batch
Content-Type: application/json
Authorization: Bearer your-api-key

{
  "decisions": [
    {
      "inputData": { /* ... */ },
      "jurisdiction": "US",
      "decisionType": "AML_RISK_ASSESSMENT"
    },
    {
      "inputData": { /* ... */ },
      "jurisdiction": "UK",
      "decisionType": "KYC_VERIFICATION"
    }
  ],
  "explanationLevel": "BASIC"
}
```

### Explainability APIs

#### Get Explanation

Retrieve detailed explanation for a previous decision.

```http
GET /explanations/{decisionId}
Authorization: Bearer your-api-key
```

**Response:**

```json
{
  "success": true,
  "data": {
    "decisionId": "dec_123456789",
    "explanation": {
      "summary": "Low-risk customer with established history",
      "detailedReasoning": "The customer has maintained a positive compliance history over 5 years. The transaction amount of $1,500.00 is within their typical range and shows no suspicious patterns.",
      "factors": [
        {
          "name": "Account Age",
          "value": "5.2 years",
          "impact": "POSITIVE",
          "confidence": 0.95
        },
        {
          "name": "Transaction History",
          "value": "245 transactions",
          "impact": "POSITIVE", 
          "confidence": 0.88
        },
        {
          "name": "Geographic Consistency",
          "value": "US only",
          "impact": "POSITIVE",
          "confidence": 0.92
        }
      ],
      "confidenceBreakdown": {
        "overall": 0.92,
        "dataQuality": 0.95,
        "modelConfidence": 0.89,
        "regulatoryCoverage": 0.92
      }
    }
  }
}
```

#### Generate Alternative Explanations

Generate different explanation formats for the same decision.

```http
POST /explanations/alternatives
Content-Type: application/json
Authorization: Bearer your-api-key

{
  "decisionId": "dec_123456789",
  "formats": ["NATURAL_LANGUAGE", "VISUAL", "STRUCTURED"]
}
```

### Compliance APIs

#### Check Compliance

Validate compliance against specific regulatory requirements.

```http
POST /compliance/check
Content-Type: application/json
Authorization: Bearer your-api-key

{
  "entity": {
    "type": "CUSTOMER",
    "id": "cust_12345",
    "data": { /* ... */ }
  },
  "regulations": ["AML", "KYC", "SANCTIONS"],
  "jurisdiction": "US"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "complianceScore": 0.87,
    "regulations": [
      {
        "name": "AML",
        "status": "COMPLIANT",
        "score": 0.92,
        "issues": []
      },
      {
        "name": "KYC",
        "status": "COMPLIANT", 
        "score": 0.85,
        "issues": []
      },
      {
        "name": "SANCTIONS",
        "status": "COMPLIANT",
        "score": 0.85,
        "issues": []
      }
    ],
    "recommendations": [
      {
        "priority": "LOW",
        "category": "MONITORING",
        "description": "Continue regular monitoring schedule"
      }
    ]
  }
}
```

#### Regulatory Updates

Get updates on regulatory requirements.

```http
GET /compliance/updates
Authorization: Bearer your-api-key

{
  "jurisdiction": "US",
  "categories": ["AML", "KYC"],
  "since": "2025-09-01T00:00:00Z"
}
```

### Audit APIs

#### Get Audit Trail

Retrieve audit trail for a specific decision or entity.

```http
GET /audit/trail/{entityId}
Authorization: Bearer your-api-key

{
  "entityType": "DECISION",
  "startTime": "2025-09-27T00:00:00Z",
  "endTime": "2025-09-27T23:59:59Z"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "auditEntries": [
      {
        "id": "audit_123456789",
        "timestamp": "2025-09-27T21:30:00Z",
        "action": "DECISION_MADE",
        "entityId": "dec_123456789",
        "entityType": "DECISION",
        "userId": "user_12345",
        "details": {
          "decisionType": "AML_RISK_ASSESSMENT",
          "outcome": "APPROVE",
          "confidence": 0.92
        },
        "cryptographicHash": "0x123456789abcdef..."
      }
    ]
  }
}
```

### Knowledge APIs

#### Get Regulatory Knowledge

Retrieve regulatory knowledge and rules.

```http
GET /knowledge/regulations
Authorization: Bearer your-api-key

{
  "jurisdiction": "US",
  "category": "AML",
  "version": "latest"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "regulations": [
      {
        "id": "reg_123456789",
        "name": "Bank Secrecy Act",
        "jurisdiction": "US",
        "category": "AML",
        "version": "2025.1",
        "content": "Full regulatory text...",
        "lastUpdated": "2025-09-01T00:00:00Z",
        "effectiveDate": "2025-09-01T00:00:00Z"
      }
    ]
  }
}
```

---

## Data Models

### Core Data Types

#### DecisionRequest
```typescript
interface DecisionRequest {
  inputData: any;
  jurisdiction: string;
  decisionType: string;
  explanationLevel?: 'BASIC' | 'DETAILED' | 'FULL';
  context?: DecisionContext;
}

interface DecisionContext {
  userId?: string;
  sessionId?: string;
  sourceSystem?: string;
  metadata?: Record<string, any>;
}
```

#### DecisionResponse
```typescript
interface DecisionResponse {
  decisionId: string;
  decision: DecisionOutcome;
  explanation: Explanation;
  regulatoryFlags: RegulatoryFlag[];
  auditTrail: AuditInfo;
  processingTime: number;
}

interface DecisionOutcome {
  outcome: string;
  confidence: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  requiresReview: boolean;
}
```

#### Explanation
```typescript
interface Explanation {
  reasoning: string;
  summary?: string;
  factors: ExplanationFactor[];
  confidenceBreakdown: ConfidenceBreakdown;
  regulatoryBasis: RegulatoryReference[];
}

interface ExplanationFactor {
  name: string;
  value: any;
  impact: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  weight: number;
  confidence: number;
  description: string;
}
```

---

## Rate Limiting

### Rate Limits by Tier

| Tier | Requests/Minute | Requests/Hour | Requests/Day |
|------|-----------------|---------------|--------------|
| Basic | 60 | 1000 | 10000 |
| Standard | 300 | 5000 | 50000 |
| Premium | 1000 | 20000 | 200000 |
| Enterprise | Custom | Custom | Custom |

### Rate Limit Headers

API responses include rate limit information:

```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200
```

### Rate Limit Error Response

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "API rate limit exceeded",
    "details": {
      "limit": 1000,
      "remaining": 0,
      "resetTime": "2025-09-27T22:00:00Z"
    }
  }
}
```

---

## Webhooks

### Webhook Configuration

#### Configure Webhook

```http
POST /webhooks/configure
Content-Type: application/json
Authorization: Bearer your-api-key

{
  "url": "https://your-webhook-url.com/gosrt-events",
  "events": ["DECISION_MADE", "COMPLIANCE_ALERT", "AUDIT_ENTRY"],
  "secret": "your-webhook-secret"
}
```

#### Webhook Event Format

```json
{
  "eventId": "evt_123456789",
  "eventType": "DECISION_MADE",
  "timestamp": "2025-09-27T21:30:00Z",
  "data": {
    "decisionId": "dec_123456789",
    "outcome": "APPROVE",
    "confidence": 0.92
  },
  "signature": "sha256=abc123..."
}
```

#### Webhook Verification

Verify webhook signatures using your secret:

```javascript
const crypto = require('crypto');

function verifyWebhookSignature(payload, signature, secret) {
  const hmac = crypto.createHmac('sha256', secret);
  hmac.update(payload);
  const digest = hmac.digest('hex');
  return signature === `sha256=${digest}`;
}
```

---

## SDK Integration

### Available SDKs

#### JavaScript/Node.js SDK
```javascript
const GOSRT = require('gosrt-sdk');

const client = new GOSRT.Client({
  apiKey: 'your-api-key',
  environment: 'production' // or 'sandbox'
});

// Make a decision
const decision = await client.decisions.make({
  inputData: { /* ... */ },
  jurisdiction: 'US',
  decisionType: 'AML_RISK_ASSESSMENT'
});

// Get explanation
const explanation = await client.explanations.get(decision.decisionId);
```

#### Python SDK
```python
import gosrt

client = gosrt.Client(
    api_key='your-api-key',
    environment='production'
)

# Make a decision
decision = client.decisions.make(
    input_data={ /* ... */ },
    jurisdiction='US',
    decision_type='AML_RISK_ASSESSMENT'
)

# Get explanation
explanation = client.explanations.get(decision.decision_id)
```

#### Java SDK
```java
GOSRTClient client = GOSRTClient.builder()
    .apiKey("your-api-key")
    .environment(Environment.PRODUCTION)
    .build();

// Make a decision
DecisionRequest request = DecisionRequest.builder()
    .inputData(inputData)
    .jurisdiction("US")
    .decisionType("AML_RISK_ASSESSMENT")
    .build();

DecisionResponse response = client.decisions().make(request);

// Get explanation
Explanation explanation = client.explanations().get(response.getDecisionId());
```

### SDK Installation

#### npm (JavaScript)
```bash
npm install gosrt-sdk
```

#### pip (Python)
```bash
pip install gosrt-sdk
```

#### Maven (Java)
```xml
<dependency>
    <groupId>org.gosrt</groupId>
    <artifactId>gosrt-sdk</artifactId>
    <version>1.0.0</version>
</dependency>
```

---

## Implementation Notes

### Best Practices

1. **Error Handling**: Implement comprehensive error handling for all API calls
2. **Retry Logic**: Use exponential backoff for retryable errors
3. **Logging**: Maintain detailed logs for debugging and auditing
4. **Security**: Never expose API keys in client-side code
5. **Monitoring**: Monitor API usage and performance metrics

### Testing

#### Sandbox Testing
- Use sandbox environment for development and testing
- Test all error scenarios and edge cases
- Validate webhook integration in sandbox

#### Load Testing
- Test performance under expected load
- Verify rate limiting behavior
- Ensure error handling works under high load

### Deployment

#### Production Deployment
- Use production API endpoints
- Implement proper key management
- Set up monitoring and alerting
- Test failover procedures

---

**GOSRT AI Standard V1.0 - API Reference**  
*Document Version: 1.0*  
*Last Updated: September 2025*  
*Maintenance Authority: GOSRT Standards Committee*