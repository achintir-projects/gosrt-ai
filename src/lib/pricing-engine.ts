/**
 * GOSRT AI Platform Pricing Engine
 * 
 * This module provides a comprehensive pricing calculator for the GOSRT platform,
 * supporting multiple editions, country packs, add-ons, usage-based pricing,
 * deployment models, support levels, and discounts.
 */

export interface CountryPack {
  iso: string;
  pack: 'Core' | 'Extended' | 'Full';
}

export interface Usage {
  extra_api_calls: number;
  extra_agent_minutes: number;
  extra_filings: number;
  extra_storage_tb_hot: number;
  extra_storage_tb_cold: number;
  extra_connectors: number;
}

export interface PricingInput {
  edition: 'Starter' | 'Growth' | 'Enterprise' | 'Regulator-SaaS' | 'Regulator-Sovereign';
  countries: CountryPack[];
  addons: Array<'KYC' | 'AML' | 'Reporting' | 'TPRM' | 'PolicyAI' | 'ModelRisk' | 'GovTech'>;
  usage: Usage;
  deployment: 'SaaS' | 'Dedicated' | 'Sovereign';
  support: 'Business' | 'Premium' | 'Mission';
  term: number; // 1, 2, or 3 years
}

export interface PricingResult {
  line_items: {
    Edition_Base: number;
    Country_Packs: number;
    Addons: number;
    Deployment_Uplift: number;
    Support_Uplift: number;
    Usage_Overages: number;
    Discounts: number;
    Setup_Fee: number;
  };
  totals: {
    Annual_Fee: number;
    OneTime_Setup: number;
    Year1_Total: number;
    Renewal_Total: number;
  };
}

export class PricingEngine {
  // Edition base pricing (annual)
  private static EDITION_PRICING = {
    'Starter': { min: 12000, max: 18000, avg: 15000 },
    'Growth': { min: 60000, max: 120000, avg: 90000 },
    'Enterprise': { min: 250000, max: 500000, avg: 400000 },
    'Regulator-SaaS': { min: 750000, max: 1500000, avg: 1200000 },
    'Regulator-Sovereign': { min: 1500000, max: 4000000, avg: 2750000 }
  };

  // Country pack pricing
  private static COUNTRY_PACK_PRICING = {
    'Core': 8000,
    'Extended': 12000,
    'Full': 18000
  };

  // Add-on pricing ranges (annual)
  private static ADDON_PRICING = {
    'KYC': { min: 20000, max: 120000, avg: 70000 },
    'AML': { min: 50000, max: 250000, avg: 150000 },
    'Reporting': { min: 25000, max: 100000, avg: 62500 },
    'TPRM': { min: 15000, max: 80000, avg: 47500 },
    'PolicyAI': { min: 12000, max: 60000, avg: 36000 },
    'ModelRisk': { min: 20000, max: 120000, avg: 70000 },
    'GovTech': { min: 60000, max: 300000, avg: 180000 }
  };

  // Deployment model uplifts and setup fees
  private static DEPLOYMENT_CONFIG = {
    'SaaS': { uplift: 0, setup: 0 },
    'Dedicated': { uplift: { min: 0.25, max: 0.40, avg: 0.325 }, setup: { min: 50000, max: 150000, avg: 100000 } },
    'Sovereign': { uplift: { min: 0.80, max: 1.50, avg: 1.15 }, setup: { min: 250000, max: 800000, avg: 525000 } }
  };

  // Support level uplifts
  private static SUPPORT_UPLIFT = {
    'Business': 0,
    'Premium': 0.10,
    'Mission': 0.18
  };

  // Usage pricing
  private static USAGE_RATES = {
    api_calls: 2, // per 1000 calls
    agent_minutes: 150, // per 1000 minutes
    filings_min: 0.60,
    filings_max: 2.00,
    storage_hot: 60, // per TB-month
    storage_cold: 12, // per TB-month
    connectors_standard: 600, // per year
    connectors_premium: 3000 // per year
  };

  // Discount rates
  private static DISCOUNTS = {
    annual_prepay: 0.05,
    term_2_year: 0.08,
    term_3_year: 0.12,
    multi_country: 0.10
  };

  /**
   * Calculate pricing for the given input
   */
  public static calculate(input: PricingInput): PricingResult {
    // 1. Calculate base edition price (using average for simplicity)
    const editionBase = this.EDITION_PRICING[input.edition].avg;

    // 2. Calculate country packs total
    const countryPacksTotal = input.countries.reduce((total, country) => {
      return total + this.COUNTRY_PACK_PRICING[country.pack];
    }, 0);

    // 3. Calculate add-ons total (using average pricing)
    const addonsTotal = input.addons.reduce((total, addon) => {
      return total + this.ADDON_PRICING[addon].avg;
    }, 0);

    // 4. Calculate deployment uplift and setup fee
    const deploymentConfig = this.DEPLOYMENT_CONFIG[input.deployment];
    const baseForDeployment = editionBase + countryPacksTotal + addonsTotal;
    const deploymentUplift = typeof deploymentConfig.uplift === 'number' 
      ? 0 
      : baseForDeployment * deploymentConfig.uplift.avg;
    const setupFee = typeof deploymentConfig.setup === 'number' 
      ? deploymentConfig.setup 
      : deploymentConfig.setup.avg;

    // 5. Calculate support uplift
    const supportBase = editionBase + countryPacksTotal + addonsTotal + deploymentUplift;
    const supportUplift = supportBase * this.SUPPORT_UPLIFT[input.support];

    // 6. Calculate usage overages
    const usageOverages = this.calculateUsageOverages(input.usage);

    // 7. Calculate total annual fee before discounts
    const annualFeeBeforeDiscounts = editionBase + countryPacksTotal + addonsTotal + 
                                   deploymentUplift + supportUplift + usageOverages;

    // 8. Calculate discounts
    const discounts = this.calculateDiscounts(input, annualFeeBeforeDiscounts);

    // 9. Calculate final totals
    const annualFee = annualFeeBeforeDiscounts - discounts;
    const year1Total = annualFee + setupFee;
    const renewalTotal = annualFee; // Renewal doesn't include setup fee

    return {
      line_items: {
        Edition_Base: editionBase,
        Country_Packs: countryPacksTotal,
        Addons: addonsTotal,
        Deployment_Uplift: deploymentUplift,
        Support_Uplift: supportUplift,
        Usage_Overages: usageOverages,
        Discounts: -discounts, // Negative to show as reduction
        Setup_Fee: setupFee
      },
      totals: {
        Annual_Fee: annualFee,
        OneTime_Setup: setupFee,
        Year1_Total: year1Total,
        Renewal_Total: renewalTotal
      }
    };
  }

  /**
   * Calculate usage overages
   */
  private static calculateUsageOverages(usage: Usage): number {
    let total = 0;

    // API calls
    total += (usage.extra_api_calls / 1000) * this.USAGE_RATES.api_calls;

    // Agent minutes
    total += (usage.extra_agent_minutes / 1000) * this.USAGE_RATES.agent_minutes;

    // Filings (using average rate)
    const filingsRate = (this.USAGE_RATES.filings_min + this.USAGE_RATES.filings_max) / 2;
    total += usage.extra_filings * filingsRate;

    // Storage
    total += usage.extra_storage_tb_hot * this.USAGE_RATES.storage_hot;
    total += usage.extra_storage_tb_cold * this.USAGE_RATES.storage_cold;

    // Connectors (assuming standard connectors)
    total += usage.extra_connectors * this.USAGE_RATES.connectors_standard;

    return Math.round(total);
  }

  /**
   * Calculate applicable discounts
   */
  private static calculateDiscounts(input: PricingInput, baseAmount: number): number {
    let totalDiscount = 0;

    // Term discount
    if (input.term === 2) {
      totalDiscount += baseAmount * this.DISCOUNTS.term_2_year;
    } else if (input.term === 3) {
      totalDiscount += baseAmount * this.DISCOUNTS.term_3_year;
    }

    // Multi-country discount (5 or more countries)
    if (input.countries.length >= 5) {
      totalDiscount += baseAmount * this.DISCOUNTS.multi_country;
    }

    return Math.round(totalDiscount);
  }

  /**
   * Get available editions
   */
  public static getEditions(): Array<{ value: string; label: string; description: string }> {
    return [
      { value: 'Starter', label: 'Starter', description: '$12k–$18k/yr' },
      { value: 'Growth', label: 'Growth', description: '$60k–$120k/yr' },
      { value: 'Enterprise', label: 'Enterprise', description: '$250k–$500k/yr' },
      { value: 'Regulator-SaaS', label: 'Regulator Suite (SaaS)', description: '$750k–$1.5M/yr' },
      { value: 'Regulator-Sovereign', label: 'Regulator Suite (Sovereign)', description: '$1.5M–$4M/yr' }
    ];
  }

  /**
   * Get available country packs
   */
  public static getCountryPacks(): Array<{ value: string; label: string; price: string }> {
    return [
      { value: 'Core', label: 'Core', price: '$8k/yr' },
      { value: 'Extended', label: 'Extended', price: '$12k/yr' },
      { value: 'Full', label: 'Full Sector Suite', price: '$18k/yr' }
    ];
  }

  /**
   * Get available add-ons
   */
  public static getAddons(): Array<{ value: string; label: string; price: string }> {
    return [
      { value: 'KYC', label: 'KYC/KYB Engine', price: '$20k–$120k' },
      { value: 'AML', label: 'AML Monitoring', price: '$50k–$250k' },
      { value: 'Reporting', label: 'Reporting Studio', price: '$25k–$100k' },
      { value: 'TPRM', label: 'Third-Party Risk', price: '$15k–$80k' },
      { value: 'PolicyAI', label: 'Policy AI Co-Pilot', price: '$12k–$60k' },
      { value: 'ModelRisk', label: 'Model Risk & Explainability', price: '$20k–$120k' },
      { value: 'GovTech', label: 'GovTech Agent OS', price: '$60k–$300k' }
    ];
  }

  /**
   * Get available deployment models
   */
  public static getDeploymentModels(): Array<{ value: string; label: string; description: string }> {
    return [
      { value: 'SaaS', label: 'SaaS', description: 'Default, no uplift' },
      { value: 'Dedicated', label: 'Dedicated Cloud', description: '+25%–40% uplift, $50k–$150k setup' },
      { value: 'Sovereign', label: 'Sovereign/On-Prem', description: '+80%–150% uplift, $250k–$800k setup' }
    ];
  }

  /**
   * Get available support levels
   */
  public static getSupportLevels(): Array<{ value: string; label: string; uplift: string }> {
    return [
      { value: 'Business', label: 'Business', uplift: 'Included' },
      { value: 'Premium', label: 'Premium', uplift: '+10% of annual fee' },
      { value: 'Mission', label: 'Mission-Critical', uplift: '+18% of annual fee' }
    ];
  }
}