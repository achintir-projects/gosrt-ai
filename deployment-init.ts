#!/usr/bin/env tsx

/**
 * Deployment initialization script
 * This script ensures the database is properly set up before the application starts
 */

import { execSync } from 'child_process'
import { existsSync } from 'fs'
import { join } from 'path'

console.log('🚀 Starting deployment initialization...')

async function main() {
  try {
    // 1. Check if database file exists
    const dbPath = process.env.DATABASE_URL?.replace('file:', '') || './db/custom.db'
    
    if (!existsSync(dbPath)) {
      console.log('📦 Database file not found, creating...')
      execSync('npx prisma db push', { stdio: 'inherit' })
    } else {
      console.log('📦 Database file exists, checking schema...')
      execSync('npx prisma db push', { stdio: 'inherit' })
    }

    // 2. Generate Prisma client
    console.log('🔧 Generating Prisma client...')
    execSync('npx prisma generate', { stdio: 'inherit' })

    // 3. Check if database has data, if not seed it
    console.log('🌱 Checking database data...')
    const { PrismaClient } = await import('@prisma/client')
    const db = new PrismaClient()

    try {
      const workflowCount = await db.governanceWorkflow.count()
      const assetCount = await db.complianceAsset.count()
      
      if (workflowCount === 0 && assetCount === 0) {
        console.log('📊 Database is empty, seeding with test data...')
        execSync('npm run db:seed', { stdio: 'inherit' })
      } else {
        console.log(`✅ Database already contains ${workflowCount} workflows and ${assetCount} assets`)
      }
    } finally {
      await db.$disconnect()
    }

    console.log('✅ Deployment initialization completed successfully!')
  } catch (error) {
    console.error('❌ Deployment initialization failed:', error)
    process.exit(1)
  }
}

main()