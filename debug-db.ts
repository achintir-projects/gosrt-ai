import { db } from './src/lib/db'

async function debugDatabase() {
  console.log('=== Database Debug ===')
  
  // Check Knowledge Objects
  const knowledgeObjects = await db.knowledgeObject.findMany({
    take: 5,
    include: {
      dslRules: true
    }
  })
  
  console.log(`Total Knowledge Objects: ${knowledgeObjects.length}`)
  console.log('Sample Knowledge Objects:')
  knowledgeObjects.forEach(ko => {
    console.log(`- ${ko.name} (${ko.jurisdiction}, ${ko.category}) - ${ko.dslRules.length} DSL rules`)
  })
  
  // Check DSL Rules
  const dslRules = await db.dSLRule.findMany({
    take: 5,
    include: {
      knowledgeObject: true
    }
  })
  
  console.log(`\nTotal DSL Rules: ${dslRules.length}`)
  console.log('Sample DSL Rules:')
  dslRules.forEach(rule => {
    console.log(`- ${rule.name} (${rule.status}) -> ${rule.knowledgeObject?.name || 'No KO'}`)
  })
  
  // Check counts
  const totalKO = await db.knowledgeObject.count();
  const totalDSL = await db.dSLRule.count();
  
  console.log(`\n=== Totals ===`)
  console.log(`Knowledge Objects: ${totalKO}`)
  console.log(`DSL Rules: ${totalDSL}`)
  
  // Check jurisdictions and domains
  const jurisdictions = await db.knowledgeObject.findMany({
    select: { jurisdiction: true },
    distinct: ['jurisdiction']
  });
  
  const domains = await db.knowledgeObject.findMany({
    select: { category: true },
    distinct: ['category']
  });
  
  console.log(`\nJurisdictions: ${jurisdictions.map(j => j.jurisdiction).join(', ')}`)
  console.log(`Domains: ${domains.map(d => d.category).join(', ')}`)
  
  process.exit(0)
}

debugDatabase().catch(console.error)