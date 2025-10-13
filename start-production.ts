#!/usr/bin/env tsx

/**
 * Production startup script with deployment checks
 */

import { spawn } from 'child_process'
import { existsSync } from 'fs'

console.log('🚀 Starting production server...')

async function startServer() {
  try {
    // Run deployment initialization
    console.log('🔍 Running deployment initialization...')
    const initProcess = spawn('tsx', ['deployment-init.ts'], {
      stdio: 'inherit',
      shell: true
    })

    await new Promise((resolve, reject) => {
      initProcess.on('close', (code) => {
        if (code === 0) {
          resolve(code)
        } else {
          reject(new Error(`Deployment initialization failed with code ${code}`))
        }
      })
    })

    console.log('✅ Deployment initialization completed')
    console.log('🌐 Starting main application server...')

    // Start the main server
    const serverProcess = spawn('tsx', ['server.ts'], {
      stdio: 'inherit',
      shell: true,
      env: { ...process.env, NODE_ENV: 'production' }
    })

    serverProcess.on('error', (error) => {
      console.error('❌ Server error:', error)
      process.exit(1)
    })

    // Handle graceful shutdown
    process.on('SIGTERM', () => {
      console.log('🛑 Received SIGTERM, shutting down gracefully...')
      serverProcess.kill('SIGTERM')
    })

    process.on('SIGINT', () => {
      console.log('🛑 Received SIGINT, shutting down gracefully...')
      serverProcess.kill('SIGINT')
    })

  } catch (error) {
    console.error('❌ Failed to start production server:', error)
    process.exit(1)
  }
}

startServer()