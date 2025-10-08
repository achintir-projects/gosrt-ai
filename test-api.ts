import { NextRequest } from 'next/server'

// Test the API logic directly
async function testAPILogic() {
  console.log('=== Testing API Logic ===')
  
  // Mock the request with no filters (should return all)
  const mockRequest = {
    url: 'http://localhost:3000/api/dsl-rules'
  } as NextRequest
  
  const { searchParams } = new URL(mockRequest.url)
  const jurisdiction = searchParams.get('jurisdiction')
  const domain = searchParams.get('domain')
  const status = searchParams.get('status')
  const search = searchParams.get('search')
  
  console.log('Query params:', { jurisdiction, domain, status, search })
  
  // Build where clause for filtering
  const where: any = {}
  
  if (jurisdiction && jurisdiction !== 'all') {
    where.knowledgeObject = {
      jurisdiction: {
        contains: jurisdiction,
        mode: 'insensitive'
      }
    }
  }
  
  if (domain && domain !== 'all') {
    where.knowledgeObject = {
      ...where.knowledgeObject,
      category: {
        contains: domain,
        mode: 'insensitive'
      }
    }
  }
  
  if (status && status !== 'all') {
    where.status = status
  }
  
  if (search) {
    where.OR = [
      {
        name: {
          contains: search,
          mode: 'insensitive'
        }
      },
      {
        description: {
          contains: search,
          mode: 'insensitive'
        }
      },
      {
        knowledgeObject: {
          name: {
            contains: search,
            mode: 'insensitive'
          }
        }
      }
    ]
  }
  
  console.log('Where clause:', JSON.stringify(where, null, 2))
  
  // Test with different filter combinations
  const testCases = [
    { name: 'No filters', params: {} },
    { name: 'All jurisdictions', params: { jurisdiction: 'all' } },
    { name: 'All domains', params: { domain: 'all' } },
    { name: 'Specific jurisdiction', params: { jurisdiction: 'United States' } },
    { name: 'Specific domain', params: { domain: 'AML' } },
    { name: 'Both specific', params: { jurisdiction: 'United States', domain: 'AML' } },
  ]
  
  for (const testCase of testCases) {
    console.log(`\n--- Test Case: ${testCase.name} ---`)
    
    const testWhere: any = {}
    
    if (testCase.params.jurisdiction && testCase.params.jurisdiction !== 'all') {
      testWhere.knowledgeObject = {
        jurisdiction: {
          contains: testCase.params.jurisdiction,
          mode: 'insensitive'
        }
      }
    }
    
    if (testCase.params.domain && testCase.params.domain !== 'all') {
      testWhere.knowledgeObject = {
        ...testWhere.knowledgeObject,
        category: {
          contains: testCase.params.domain,
          mode: 'insensitive'
        }
      }
    }
    
    console.log('Test where clause:', JSON.stringify(testWhere, null, 2))
  }
  
  process.exit(0)
}

testAPILogic().catch(console.error)