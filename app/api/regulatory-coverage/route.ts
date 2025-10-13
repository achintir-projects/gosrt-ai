import { NextRequest, NextResponse } from 'next/server'
import { readFileSync } from 'fs'
import { join } from 'path'

interface DSLRule {
  id: string
  name: string
  description?: string
  code: string
  language: string
  version: string
  status: "DRAFT" | "ACTIVE" | "DEPRECATED"
  compiledAt?: string
  knowledgeObjectId: string
  knowledgeObject: {
    id: string
    name: string
    jurisdiction: string
    category: string
    type: string
    source: string
    version: string
    status: string
    createdAt: string
    updatedAt: string
  }
  ruleVersions: Array<{
    id: string
    version: string
    code: string
    status: string
    isActive: boolean
  }>
  decisionBundles: Array<{
    id: string
    name: string
    status: string
    confidence: number
    createdAt: string
  }>
  certifications: Array<{
    id: string
    level: string
    status: string
    createdAt: string
  }>
  createdAt: string
  updatedAt: string
}

interface CountryCoverage {
  name: string
  code: string
  region: string
  totalRules: number
  activeRules: number
  totalDomains: number
  domains: DomainCoverage[]
  coverage: number
  lastUpdate: string
}

interface DomainCoverage {
  name: string
  ruleCount: number
  activeRuleCount: number
  coverage: number
}

interface RegionalSummary {
  region: string
  countries: number
  totalRules: number
  activeRules: number
  avgCoverage: number
  topCountries: string[]
}

interface RegulatoryCoverageResponse {
  success: boolean
  data: {
    countries: CountryCoverage[]
    regions: RegionalSummary[]
    summary: {
      totalCountries: number
      totalRules: number
      activeRules: number
      totalDomains: number
      avgCoverage: number
      regions: string[]
    }
  }
  error?: string
}

// Region mapping for countries
const getRegionForCountry = (country: string): string => {
  const regionMap: Record<string, string> = {
    'United States': 'North America',
    'Canada': 'North America',
    'United Kingdom': 'Europe',
    'European Union': 'Europe',
    'Germany': 'Europe',
    'France': 'Europe',
    'Italy': 'Europe',
    'Spain': 'Europe',
    'Netherlands': 'Europe',
    'Belgium': 'Europe',
    'Austria': 'Europe',
    'Denmark': 'Europe',
    'Norway': 'Europe',
    'Finland': 'Europe',
    'Sweden': 'Europe',
    'Poland': 'Europe',
    'Ireland': 'Europe',
    'Switzerland': 'Europe',
    'Singapore': 'Asia Pacific',
    'Japan': 'Asia Pacific',
    'Hong Kong': 'Asia Pacific',
    'China': 'Asia Pacific',
    'South Korea': 'Asia Pacific',
    'India': 'Asia Pacific',
    'Thailand': 'Asia Pacific',
    'Malaysia': 'Asia Pacific',
    'Indonesia': 'Asia Pacific',
    'Philippines': 'Asia Pacific',
    'Vietnam': 'Asia Pacific',
    'Pakistan': 'Asia Pacific',
    'United Arab Emirates': 'Middle East',
    'Saudi Arabia': 'Middle East',
    'Qatar': 'Middle East',
    'Kuwait': 'Middle East',
    'Bahrain': 'Middle East',
    'Oman': 'Middle East',
    'Israel': 'Middle East',
    'Turkey': 'Middle East',
    'Egypt': 'Africa',
    'South Africa': 'Africa',
    'Nigeria': 'Africa',
    'Kenya': 'Africa',
    'Ghana': 'Africa',
    'Morocco': 'Africa',
    'Brazil': 'Latin America',
    'Argentina': 'Latin America',
    'Chile': 'Latin America',
    'Colombia': 'Latin America',
    'Peru': 'Latin America',
    'Mexico': 'Latin America',
    'Australia': 'Oceania',
    'New Zealand': 'Oceania'
  }
  
  return regionMap[country] || 'Other'
}

// Country code mapping
const getCountryCode = (country: string): string => {
  const countryCodeMap: Record<string, string> = {
    'United States': 'US',
    'Canada': 'CA',
    'United Kingdom': 'GB',
    'European Union': 'EU',
    'Germany': 'DE',
    'France': 'FR',
    'Italy': 'IT',
    'Spain': 'ES',
    'Netherlands': 'NL',
    'Belgium': 'BE',
    'Austria': 'AT',
    'Denmark': 'DK',
    'Norway': 'NO',
    'Finland': 'FI',
    'Sweden': 'SE',
    'Poland': 'PL',
    'Ireland': 'IE',
    'Switzerland': 'CH',
    'Singapore': 'SG',
    'Japan': 'JP',
    'Hong Kong': 'HK',
    'China': 'CN',
    'South Korea': 'KR',
    'India': 'IN',
    'Thailand': 'TH',
    'Malaysia': 'MY',
    'Indonesia': 'ID',
    'Philippines': 'PH',
    'Vietnam': 'VN',
    'Pakistan': 'PK',
    'United Arab Emirates': 'AE',
    'Saudi Arabia': 'SA',
    'Qatar': 'QA',
    'Kuwait': 'KW',
    'Bahrain': 'BH',
    'Oman': 'OM',
    'Israel': 'IL',
    'Turkey': 'TR',
    'Egypt': 'EG',
    'South Africa': 'ZA',
    'Nigeria': 'NG',
    'Kenya': 'KE',
    'Ghana': 'GH',
    'Morocco': 'MA',
    'Brazil': 'BR',
    'Argentina': 'AR',
    'Chile': 'CL',
    'Colombia': 'CO',
    'Peru': 'PE',
    'Mexico': 'MX',
    'Australia': 'AU',
    'New Zealand': 'NZ'
  }
  
  return countryCodeMap[country] || 'XX'
}

export async function GET(request: NextRequest) {
  try {
    // Load DSL rules
    const dslRules: DSLRule[] = JSON.parse(
      readFileSync(join(process.cwd(), 'expanded-dsl-rules-with-missing-countries.json'), 'utf-8')
    )

    // Create country coverage map
    const countryMap = new Map<string, {
      name: string
      code: string
      region: string
      totalRules: number
      activeRules: number
      domains: Map<string, { ruleCount: number; activeRuleCount: number }>
    }>()

    // Process rules to build country coverage
    dslRules.forEach(rule => {
      const jurisdiction = rule.knowledgeObject.jurisdiction
      const domain = rule.knowledgeObject.category
      const isActive = rule.status === 'ACTIVE'

      if (!countryMap.has(jurisdiction)) {
        countryMap.set(jurisdiction, {
          name: jurisdiction,
          code: getCountryCode(jurisdiction),
          region: getRegionForCountry(jurisdiction),
          totalRules: 0,
          activeRules: 0,
          domains: new Map()
        })
      }

      const country = countryMap.get(jurisdiction)!
      country.totalRules++
      if (isActive) {
        country.activeRules++
      }

      if (!country.domains.has(domain)) {
        country.domains.set(domain, { ruleCount: 0, activeRuleCount: 0 })
      }

      const domainData = country.domains.get(domain)!
      domainData.ruleCount++
      if (isActive) {
        domainData.activeRuleCount++
      }
    })

    // Convert to CountryCoverage array
    const countries: CountryCoverage[] = Array.from(countryMap.values()).map(country => {
      const domains: DomainCoverage[] = Array.from(country.domains.entries()).map(([name, data]) => ({
        name,
        ruleCount: data.ruleCount,
        activeRuleCount: data.activeRuleCount,
        coverage: data.ruleCount > 0 ? Math.min(100, (data.activeRuleCount / data.ruleCount) * 100) : 0
      }))

      return {
        name: country.name,
        code: country.code,
        region: country.region,
        totalRules: country.totalRules,
        activeRules: country.activeRules,
        totalDomains: domains.length,
        domains,
        coverage: country.totalRules > 0 ? Math.min(100, (country.activeRules / country.totalRules) * 100) : 0,
        lastUpdate: '2025-06-23' // Could be calculated from rule timestamps
      }
    })

    // Create regional summaries
    const regionMap = new Map<string, {
      region: string
      countries: string[]
      totalRules: number
      activeRules: number
    }>()

    countries.forEach(country => {
      if (!regionMap.has(country.region)) {
        regionMap.set(country.region, {
          region: country.region,
          countries: [],
          totalRules: 0,
          activeRules: 0
        })
      }

      const region = regionMap.get(country.region)!
      region.countries.push(country.name)
      region.totalRules += country.totalRules
      region.activeRules += country.activeRules
    })

    const regions: RegionalSummary[] = Array.from(regionMap.values()).map(region => ({
      region: region.region,
      countries: region.countries.length,
      totalRules: region.totalRules,
      activeRules: region.activeRules,
      avgCoverage: region.totalRules > 0 ? (region.activeRules / region.totalRules) * 100 : 0,
      topCountries: region.countries.slice(0, 3) // Top 3 countries by name (could be by coverage)
    }))

    // Create summary
    const summary = {
      totalCountries: countries.length,
      totalRules: countries.reduce((sum, c) => sum + c.totalRules, 0),
      activeRules: countries.reduce((sum, c) => sum + c.activeRules, 0),
      totalDomains: Math.max(...countries.map(c => c.totalDomains)),
      avgCoverage: countries.length > 0 ? countries.reduce((sum, c) => sum + c.coverage, 0) / countries.length : 0,
      regions: regions.map(r => r.region)
    }

    const response: RegulatoryCoverageResponse = {
      success: true,
      data: {
        countries,
        regions,
        summary
      }
    }

    return NextResponse.json(response)

  } catch (error) {
    console.error('Error generating regulatory coverage data:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to generate regulatory coverage data'
    }, { status: 500 })
  }
}