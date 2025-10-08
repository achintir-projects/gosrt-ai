import { db } from './src/lib/db'

async function testAPIDirect() {
  console.log('=== Testing API Direct ===')
  
  try {
    // Test the exact query from the API
    const where = {}
    
    const dslRules = await db.dSLRule.findMany({
      where,
      include: {
        knowledgeObject: true,
        ruleVersions: {
          where: {
            isActive: true
          },
          take: 1
        },
        decisionBundles: {
          take: 5,
          orderBy: {
            createdAt: 'desc'
          }
        },
        certifications: {
          take: 3,
          orderBy: {
            createdAt: 'desc'
          }
        }
      },
      orderBy: {
        updatedAt: 'desc'
      }
    })
    
    console.log(`Found ${dslRules.length} DSL rules`)
    
    if (dslRules.length > 0) {
      console.log('First DSL rule:', {
        id: dslRules[0].id,
        name: dslRules[0].name,
        status: dslRules[0].status,
        knowledgeObject: dslRules[0].knowledgeObject?.name
      })
    }
    
    // Test with a specific filter
    const filteredRules = await db.dSLRule.findMany({
      where: {
        knowledgeObject: {
          jurisdiction: {
            contains: 'United States'
          }
        }
      },
      include: {
        knowledgeObject: true
      }
    })
    
    console.log(`\nFiltered rules (United States): ${filteredRules.length}`)
    
    // Test jurisdictions query
    const jurisdictions = await db.knowledgeObject.findMany({
      select: {
        jurisdiction: true
      },
      distinct: ['jurisdiction'],
      where: {
        dslRules: {
          some: {}
        }
      }
    })
    
    console.log(`\nJurisdictions found: ${jurisdictions.length}`)
    console.log('Jurisdictions:', jurisdictions.map(j => j.jurisdiction).slice(0, 5))
    
    // Test domains query
    const domains = await db.knowledgeObject.findMany({
      select: {
        category: true
      },
      distinct: ['category'],
      where: {
        dslRules: {
          some: {}
        }
      }
    })
    
    console.log(`\nDomains found: ${domains.length}`)
    console.log('Domains:', domains.map(d => d.category))
    
  } catch (error) {
    console.error('Error:', error)
  }
  
  process.exit(0)
}

testAPIDirect().catch(console.error)