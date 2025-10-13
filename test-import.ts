// Test import
import { db } from './src/lib/db'

console.log('DB import successful:', typeof db)
console.log('DB object:', Object.keys(db))