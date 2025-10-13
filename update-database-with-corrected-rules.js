const fs = require('fs');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function updateDatabaseWithCorrectedRules() {
  try {
    console.log('Starting database update with corrected cyber security rules...');
    
    // Read corrected DSL rules
    const correctedRules = JSON.parse(fs.readFileSync('./global-dsl-rules-corrected.json', 'utf8'));
    
    console.log(`Loaded ${correctedRules.length} corrected rules`);
    
    // Update each rule in the database
    for (const rule of correctedRules) {
      try {
        // Check if rule exists
        const existingRule = await prisma.dSLRule.findUnique({
          where: { id: rule.id }
        });
        
        if (existingRule) {
          // Update existing rule
          await prisma.dSLRule.update({
            where: { id: rule.id },
            data: {
              name: rule.name,
              description: rule.description,
              code: rule.code,
              language: rule.language,
              version: rule.version,
              status: rule.status,
              compiledAt: rule.compiledAt ? new Date(rule.compiledAt) : null,
              knowledgeObjectId: rule.knowledgeObjectId,
              updatedAt: new Date(rule.updatedAt)
            }
          });
          
          // Update knowledge object
          await prisma.knowledgeObject.update({
            where: { id: rule.knowledgeObject.id },
            data: {
              name: rule.knowledgeObject.name,
              jurisdiction: rule.knowledgeObject.jurisdiction,
              category: rule.knowledgeObject.category, // This should now be "RegTech" instead of "Cyber Security"
              type: rule.knowledgeObject.type,
              source: rule.knowledgeObject.source,
              version: rule.knowledgeObject.version,
              status: rule.knowledgeObject.status,
              updatedAt: new Date(rule.knowledgeObject.updatedAt)
            }
          });
          
          console.log(`Updated rule: ${rule.name}`);
        } else {
          // Create new rule if it doesn't exist
          await prisma.dSLRule.create({
            data: {
              id: rule.id,
              name: rule.name,
              description: rule.description,
              code: rule.code,
              language: rule.language,
              version: rule.version,
              status: rule.status,
              compiledAt: rule.compiledAt ? new Date(rule.compiledAt) : null,
              knowledgeObjectId: rule.knowledgeObjectId,
              createdAt: new Date(rule.createdAt),
              updatedAt: new Date(rule.updatedAt)
            }
          });
          
          // Ensure knowledge object exists
          const existingKO = await prisma.knowledgeObject.findUnique({
            where: { id: rule.knowledgeObject.id }
          });
          
          if (existingKO) {
            await prisma.knowledgeObject.update({
              where: { id: rule.knowledgeObject.id },
              data: {
                name: rule.knowledgeObject.name,
                jurisdiction: rule.knowledgeObject.jurisdiction,
                category: rule.knowledgeObject.category,
                type: rule.knowledgeObject.type,
                source: rule.knowledgeObject.source,
                version: rule.knowledgeObject.version,
                status: rule.knowledgeObject.status,
                updatedAt: new Date(rule.knowledgeObject.updatedAt)
              }
            });
          } else {
            await prisma.knowledgeObject.create({
              data: {
                id: rule.knowledgeObject.id,
                name: rule.knowledgeObject.name,
                jurisdiction: rule.knowledgeObject.jurisdiction,
                category: rule.knowledgeObject.category,
                type: rule.knowledgeObject.type,
                source: rule.knowledgeObject.source,
                version: rule.knowledgeObject.version,
                status: rule.knowledgeObject.status,
                createdAt: new Date(rule.knowledgeObject.createdAt),
                updatedAt: new Date(rule.knowledgeObject.updatedAt)
              }
            });
          }
          
          console.log(`Created new rule: ${rule.name}`);
        }
      } catch (error) {
        console.error(`Error processing rule ${rule.id}:`, error.message);
      }
    }
    
    console.log('Database update completed successfully');
    
    // Verify the update by checking domain counts
    const domainStats = await prisma.knowledgeObject.groupBy({
      by: ['category'],
      _count: {
        id: true
      }
    });
    
    console.log('\n=== DOMAIN STATISTICS AFTER UPDATE ===');
    domainStats.forEach(stat => {
      console.log(`${stat.category}: ${stat._count.id} rules`);
    });
    
  } catch (error) {
    console.error('Error updating database:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Run the update
updateDatabaseWithCorrectedRules()
  .then(() => {
    console.log('Database update process completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Database update failed:', error);
    process.exit(1);
  });