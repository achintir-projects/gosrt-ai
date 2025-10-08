# GOSRT AI Platform Pricing Engine

This document describes the comprehensive pricing engine for the GOSRT AI Platform, supporting multiple editions, country packs, add-ons, usage-based pricing, deployment models, support levels, and discounts.

## Overview

The pricing engine provides a modular, configurable system that calculates pricing for SaaS, Dedicated, and Sovereign deployments with the following components:

- **Editions**: Base subscription tiers (Starter, Growth, Enterprise, Regulator Suite)
- **Country Packs**: Regulatory coverage for specific countries (Core, Extended, Full)
- **Add-Ons**: Enhanced capabilities (KYC/KYB, AML, Reporting, etc.)
- **Usage Meters**: Pay-as-you-go pricing for overages
- **Deployment Models**: SaaS, Dedicated Cloud, Sovereign/On-Prem
- **Support Levels**: Business, Premium, Mission-Critical
- **Discounts**: Term-based and volume discounts

## Components

### 1. Pricing Engine Library (`src/lib/pricing-engine.ts`)

The core pricing calculation engine with the following features:

- **PricingEngine.calculate(input)**: Main calculation method
- **Configuration constants**: All pricing rules and rates
- **Helper methods**: Get available options for UI components
- **TypeScript interfaces**: Full type safety

#### Example Usage:

```typescript
import { PricingEngine, PricingInput } from '@/lib/pricing-engine';

const input: PricingInput = {
  edition: 'Enterprise',
  countries: [{ iso: 'GH', pack: 'Full' }],
  addons: ['AML', 'PolicyAI'],
  usage: {
    extra_api_calls: 500000,
    extra_agent_minutes: 10000,
    extra_filings: 2000,
    extra_storage_tb_hot: 2,
    extra_storage_tb_cold: 10,
    extra_connectors: 3
  },
  deployment: 'Dedicated',
  support: 'Premium',
  term: 2
};

const result = PricingEngine.calculate(input);
console.log(result);
```

### 2. Pricing Calculator UI (`src/components/pricing-calculator.tsx`)

Interactive React component for pricing configuration with:

- **Configuration Panel**: All pricing options with real-time updates
- **Pricing Summary**: Live calculation results
- **Detailed Breakdown**: Line-item cost analysis
- **Responsive Design**: Works on all screen sizes
- **Professional UI**: Consistent with GOSRT design system

### 3. API Endpoint (`src/app/api/pricing/route.ts`)

RESTful API for programmatic pricing calculations:

- **POST /api/pricing**: Calculate pricing with JSON input
- **GET /api/pricing**: Get available options

#### API Usage:

```bash
# Calculate pricing
curl -X POST http://localhost:3000/api/pricing \
  -H "Content-Type: application/json" \
  -d '{
    "edition": "Enterprise",
    "countries": [{"iso": "GH", "pack": "Full"}],
    "addons": ["AML", "PolicyAI"],
    "usage": {
      "extra_api_calls": 500000,
      "extra_agent_minutes": 10000,
      "extra_filings": 2000,
      "extra_storage_tb_hot": 2,
      "extra_storage_tb_cold": 10,
      "extra_connectors": 3
    },
    "deployment": "Dedicated",
    "support": "Premium",
    "term": 2
  }'

# Get available options
curl http://localhost:3000/api/pricing
```

### 4. Pricing Page (`src/app/pricing/page.tsx`)

Dedicated pricing calculator page accessible at `/pricing`.

## Pricing Structure

### Editions (Base Subscription)

| Edition | Annual Range | Description |
|---------|-------------|-------------|
| Starter | $12k–$18k | Entry-level regulatory compliance |
| Growth | $60k–$120k | Growing compliance needs |
| Enterprise | $250k–$500k | Large-scale regulatory operations |
| Regulator-SaaS | $750k–$1.5M | Regulatory body operations (SaaS) |
| Regulator-Sovereign | $1.5M–$4M | Regulatory body operations (Sovereign) |

### Country Packs

| Pack Type | Annual Fee | Coverage |
|-----------|------------|----------|
| Core | $8k | Basic regulatory framework |
| Extended | $12k | Enhanced regulatory coverage |
| Full Sector Suite | $18k | Complete sector-specific regulations |

### Add-Ons (Per Organization/Year)

| Add-On | Annual Range | Description |
|--------|-------------|-------------|
| KYC/KYB Engine | $20k–$120k | Identity verification |
| AML Monitoring | $50k–$250k | Anti-money laundering |
| Reporting Studio | $25k–$100k | Compliance reporting |
| Third-Party Risk | $15k–$80k | Vendor risk management |
| Policy AI Co-Pilot | $12k–$60k | AI policy assistance |
| Model Risk & Explainability | $20k–$120k | AI model governance |
| GovTech Agent OS | $60k–$300k | Government technology agents |

### Usage Meters

| Resource | Rate | Unit |
|----------|------|------|
| API calls | $2 | per 1,000 extra calls |
| Agent minutes | $150 | per 1,000 extra minutes |
| Filings | $0.60–$2.00 | each (after quota) |
| Storage (hot) | $60 | per TB-month |
| Storage (cold) | $12 | per TB-month |
| Connectors | $600/$3k | standard/premium per year |

### Deployment Models

| Model | Uplift | Setup Fee |
|-------|--------|-----------|
| SaaS | None | $0 |
| Dedicated Cloud | +25%–40% | $50k–$150k |
| Sovereign/On-Prem | +80%–150% | $250k–$800k |

### Support Levels

| Level | Uplift | Description |
|-------|--------|-------------|
| Business | Included | Standard business hours support |
| Premium | +10% | Extended hours, faster response |
| Mission-Critical | +18% | 24/7 support, dedicated account manager |

### Discounts

| Discount Type | Rate | Conditions |
|---------------|------|------------|
| Annual prepay | -5% | Prepay annual fee |
| 2-year term | -8% | 2-year contract |
| 3-year term | -12% | 3-year contract |
| Multi-country | -10% | 5+ countries |

## Integration Examples

### React Component Integration

```tsx
import { useState } from 'react';
import { PricingCalculator } from '@/components/pricing-calculator';

function MyComponent() {
  return (
    <div>
      <h1>GOSRT Platform Pricing</h1>
      <PricingCalculator />
    </div>
  );
}
```

### API Integration

```typescript
async function calculatePricing(config) {
  const response = await fetch('/api/pricing', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(config)
  });
  
  const result = await response.json();
  return result;
}
```

### Direct Engine Usage

```typescript
import { PricingEngine } from '@/lib/pricing-engine';

// Get available options
const editions = PricingEngine.getEditions();
const addons = PricingEngine.getAddons();

// Calculate pricing
const result = PricingEngine.calculate(input);
```

## Output Format

The pricing engine returns a structured JSON result:

```json
{
  "line_items": {
    "Edition_Base": 400000,
    "Country_Packs": 30000,
    "Addons": 180000,
    "Deployment_Uplift": 120000,
    "Support_Uplift": 73000,
    "Usage_Overages": 24500,
    "Discounts": -64000,
    "Setup_Fee": 80000
  },
  "totals": {
    "Annual_Fee": 739500,
    "OneTime_Setup": 80000,
    "Year1_Total": 819500,
    "Renewal_Total": 739500
  }
}
```

## Testing

The pricing engine includes comprehensive validation and error handling:

- Input validation for all required fields
- Range validation for numeric values
- Enum validation for categorical values
- Detailed error messages for invalid inputs

## Future Enhancements

Potential improvements for the pricing engine:

- **Multi-currency support**: Convert pricing to different currencies
- **Custom pricing rules**: Allow for customer-specific pricing
- **Bulk calculations**: Calculate pricing for multiple configurations
- **Price history**: Track pricing changes over time
- **Export formats**: PDF, Excel, and other export options
- **Integration with CRM**: Connect to sales and CRM systems

## Support

For questions or issues with the pricing engine, please contact the development team or create an issue in the project repository.