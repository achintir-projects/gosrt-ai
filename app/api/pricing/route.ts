import { NextRequest, NextResponse } from 'next/server';
import { PricingEngine, PricingInput, PricingResult } from '@/lib/pricing-engine';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input
    const requiredFields = ['edition', 'countries', 'addons', 'usage', 'deployment', 'support', 'term'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate edition
    const validEditions = ['Starter', 'Growth', 'Enterprise', 'Regulator-SaaS', 'Regulator-Sovereign'];
    if (!validEditions.includes(body.edition)) {
      return NextResponse.json(
        { error: `Invalid edition: ${body.edition}` },
        { status: 400 }
      );
    }

    // Validate deployment
    const validDeployments = ['SaaS', 'Dedicated', 'Sovereign'];
    if (!validDeployments.includes(body.deployment)) {
      return NextResponse.json(
        { error: `Invalid deployment: ${body.deployment}` },
        { status: 400 }
      );
    }

    // Validate support
    const validSupport = ['Business', 'Premium', 'Mission'];
    if (!validSupport.includes(body.support)) {
      return NextResponse.json(
        { error: `Invalid support level: ${body.support}` },
        { status: 400 }
      );
    }

    // Validate term
    if (body.term < 1 || body.term > 3) {
      return NextResponse.json(
        { error: 'Term must be 1, 2, or 3 years' },
        { status: 400 }
      );
    }

    // Validate countries
    if (!Array.isArray(body.countries) || body.countries.length === 0) {
      return NextResponse.json(
        { error: 'At least one country pack is required' },
        { status: 400 }
      );
    }

    const validCountryPacks = ['Core', 'Extended', 'Full'];
    for (const country of body.countries) {
      if (!country.iso || !country.pack) {
        return NextResponse.json(
          { error: 'Each country must have an ISO code and pack type' },
          { status: 400 }
        );
      }
      if (!validCountryPacks.includes(country.pack)) {
        return NextResponse.json(
          { error: `Invalid country pack: ${country.pack}` },
          { status: 400 }
        );
      }
    }

    // Validate addons
    if (!Array.isArray(body.addons)) {
      return NextResponse.json(
        { error: 'Addons must be an array' },
        { status: 400 }
      );
    }

    const validAddons = ['KYC', 'AML', 'Reporting', 'TPRM', 'PolicyAI', 'ModelRisk', 'GovTech'];
    for (const addon of body.addons) {
      if (!validAddons.includes(addon)) {
        return NextResponse.json(
          { error: `Invalid addon: ${addon}` },
          { status: 400 }
        );
      }
    }

    // Validate usage
    const usageFields = ['extra_api_calls', 'extra_agent_minutes', 'extra_filings', 
                        'extra_storage_tb_hot', 'extra_storage_tb_cold', 'extra_connectors'];
    for (const field of usageFields) {
      if (typeof body.usage[field] !== 'number' || body.usage[field] < 0) {
        return NextResponse.json(
          { error: `Invalid usage value for ${field}: must be a non-negative number` },
          { status: 400 }
        );
      }
    }

    // Calculate pricing
    const pricingInput: PricingInput = {
      edition: body.edition,
      countries: body.countries,
      addons: body.addons,
      usage: body.usage,
      deployment: body.deployment,
      support: body.support,
      term: body.term
    };

    const result: PricingResult = PricingEngine.calculate(pricingInput);

    return NextResponse.json(result);

  } catch (error) {
    console.error('Pricing calculation error:', error);
    return NextResponse.json(
      { error: 'Internal server error during pricing calculation' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return available options for the frontend
  return NextResponse.json({
    editions: PricingEngine.getEditions(),
    countryPacks: PricingEngine.getCountryPacks(),
    addons: PricingEngine.getAddons(),
    deployments: PricingEngine.getDeploymentModels(),
    supportLevels: PricingEngine.getSupportLevels()
  });
}