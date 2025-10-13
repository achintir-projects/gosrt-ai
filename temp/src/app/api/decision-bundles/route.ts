import { NextRequest, NextResponse } from 'next/server';

// Enhanced decision bundles data with optimized structure
const enhancedDecisionBundles = [
  {
    id: "bundle_001",
    name: "Customer Due Diligence Verification",
    jurisdiction: "EU",
    domain: "BANKING",
    agentType: "Compliance Officer",
    status: "ACTIVE",
    priority: "HIGH",
    description: "Verification process for customer due diligence requirements",
    rules: ["CDD_EU_001", "CDD_EU_002"],
    createdAt: "2025-06-15T10:00:00Z",
    updatedAt: "2025-06-20T14:30:00Z"
  },
  {
    id: "bundle_002",
    name: "Transaction Monitoring Alert",
    jurisdiction: "US",
    domain: "AML",
    agentType: "Analyst",
    status: "ACTIVE",
    priority: "MEDIUM",
    description: "Alert generation for suspicious transaction monitoring",
    rules: ["TM_US_001", "TM_US_002"],
    createdAt: "2025-06-16T09:15:00Z",
    updatedAt: "2025-06-21T11:45:00Z"
  },
  {
    id: "bundle_003",
    name: "NIS2 Security Incident Reporting",
    jurisdiction: "DE",
    domain: "CYBERSECURITY",
    agentType: "Security Officer",
    status: "ACTIVE",
    priority: "CRITICAL",
    description: "Security incident reporting under NIS2 directive",
    rules: ["NIS2_DE_001", "NIS2_DE_002"],
    createdAt: "2025-06-17T16:20:00Z",
    updatedAt: "2025-06-22T13:10:00Z"
  },
  {
    id: "bundle_004",
    name: "DORA Risk Assessment",
    jurisdiction: "FR",
    domain: "CYBERSECURITY",
    agentType: "Risk Manager",
    status: "ACTIVE",
    priority: "HIGH",
    description: "Risk assessment requirements under DORA regulation",
    rules: ["DORA_FR_001", "DORA_FR_002"],
    createdAt: "2025-06-18T11:30:00Z",
    updatedAt: "2025-06-23T15:20:00Z"
  },
  {
    id: "bundle_005",
    name: "Sanctions Screening Process",
    jurisdiction: "UK",
    domain: "SANCTIONS",
    agentType: "Compliance Officer",
    status: "ACTIVE",
    priority: "HIGH",
    description: "Screening process for sanctions compliance",
    rules: ["SAN_UK_001", "SAN_UK_002"],
    createdAt: "2025-06-19T08:45:00Z",
    updatedAt: "2025-06-24T10:15:00Z"
  }
];

// Optimized bundle generation with reduced data size
const generateSampleBundles = (count: number) => {
  const jurisdictions = ["EU", "US", "UK", "DE", "FR", "IT", "ES", "NL", "BE", "AT", "DK", "FI", "SE", "PL", "CZ", "HU", "RO", "BG", "HR", "SI", "SK", "EE", "LV", "LT", "MT", "CY", "LU", "PT", "GR", "IE", "CA", "AU", "JP", "SG", "CH", "NO", "IS", "LI", "AD", "MC", "SM", "VA", "IM", "GG", "JE", "KY", "BM", "BVI", "CAY", "GIB", "FK", "MS", "PN", "SH", "GS", "TC", "VG", "AI", "AG", "BS", "BB", "BZ", "DM", "GD", "GY", "JM", "LC", "VC", "KN", "TT", "ATG", "BHS", "BLZ", "BRB", "CYM", "DMA", "GRD", "GUY", "JAM", "LCA", "VCT", "SKN", "TTO"];
  
  const domains = ["BANKING", "AML", "CYBERSECURITY", "SANCTIONS", "REGTECH", "FINTECH", "INSURANCE", "INVESTMENT", "PAYMENTS", "CRYPTO"];
  
  const agentTypes = ["Compliance Officer", "Analyst", "Security Officer", "Risk Manager", "Legal Counsel", "Audit Manager", "Operations Manager", "Technology Officer", "Data Protection Officer", "Internal Auditor"];
  
  const statuses = ["ACTIVE", "DRAFT", "REVIEW", "ARCHIVED"];
  const priorities = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
  
  const bundles = [];
  
  // Generate bundles in batches for better performance
  for (let i = 6; i <= count; i++) {
    const jurisdiction = jurisdictions[Math.floor(Math.random() * jurisdictions.length)];
    const domain = domains[Math.floor(Math.random() * domains.length)];
    const agentType = agentTypes[Math.floor(Math.random() * agentTypes.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const priority = priorities[Math.floor(Math.random() * priorities.length)];
    
    bundles.push({
      id: `bundle_${String(i).padStart(3, '0')}`,
      name: `${domain} ${agentType} Bundle ${i}`,
      jurisdiction,
      domain,
      agentType,
      status,
      priority,
      description: `Bundle for ${domain} compliance managed by ${agentType}`,
      rules: [`${domain.substring(0, 3).toUpperCase()}_${jurisdiction}_${String(i).padStart(3, '0')}`],
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
    });
  }
  
  return bundles;
};

// Generate a more manageable number of bundles for better performance
const allDecisionBundles = [...enhancedDecisionBundles, ...generateSampleBundles(1995)]; // Total 2000 bundles

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const jurisdiction = searchParams.get('jurisdiction');
    const domain = searchParams.get('domain');
    const agentType = searchParams.get('agentType');
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '2000');

    // Filter bundles based on parameters
    let filteredBundles = allDecisionBundles;

    if (jurisdiction && jurisdiction !== 'All Jurisdictions') {
      filteredBundles = filteredBundles.filter(bundle => bundle.jurisdiction === jurisdiction);
    }

    if (domain && domain !== 'All Domains') {
      filteredBundles = filteredBundles.filter(bundle => bundle.domain === domain);
    }

    if (agentType && agentType !== 'All Agent Types') {
      filteredBundles = filteredBundles.filter(bundle => bundle.agentType === agentType);
    }

    if (status && status !== 'All Statuses') {
      filteredBundles = filteredBundles.filter(bundle => bundle.status === status);
    }

    if (priority && priority !== 'All Priorities') {
      filteredBundles = filteredBundles.filter(bundle => bundle.priority === priority);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredBundles = filteredBundles.filter(bundle => 
        bundle.name.toLowerCase().includes(searchLower) ||
        bundle.description.toLowerCase().includes(searchLower) ||
        bundle.id.toLowerCase().includes(searchLower)
      );
    }

    // Get unique values for dropdowns
    const jurisdictions = [...new Set(allDecisionBundles.map(bundle => bundle.jurisdiction))].sort();
    const domains = [...new Set(allDecisionBundles.map(bundle => bundle.domain))].sort();
    const agentTypes = [...new Set(allDecisionBundles.map(bundle => bundle.agentType))].sort();
    const statuses = [...new Set(allDecisionBundles.map(bundle => bundle.status))].sort();
    const priorities = [...new Set(allDecisionBundles.map(bundle => bundle.priority))].sort();

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedBundles = filteredBundles.slice(startIndex, endIndex);

    return NextResponse.json({
      bundles: paginatedBundles,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(filteredBundles.length / limit),
        totalItems: filteredBundles.length,
        itemsPerPage: limit,
        hasNext: endIndex < filteredBundles.length,
        hasPrev: page > 1
      },
      filters: {
        jurisdictions,
        domains,
        agentTypes,
        statuses,
        priorities
      },
      stats: {
        totalBundles: allDecisionBundles.length,
        filteredBundles: filteredBundles.length
      }
    });
  } catch (error) {
    console.error('Error fetching decision bundles:', error);
    return NextResponse.json(
      { error: 'Failed to fetch decision bundles' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // In a real implementation, this would create a new decision bundle
    const newBundle = {
      id: `bundle_${String(allDecisionBundles.length + 1).padStart(3, '0')}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      bundle: newBundle,
      message: 'Decision bundle created successfully'
    });
  } catch (error) {
    console.error('Error creating decision bundle:', error);
    return NextResponse.json(
      { error: 'Failed to create decision bundle' },
      { status: 500 }
    );
  }
}
