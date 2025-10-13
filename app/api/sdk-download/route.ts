import { NextRequest, NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import { join } from 'path'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const language = searchParams.get('language')
    const filename = searchParams.get('filename')

    if (!language || !filename) {
      return NextResponse.json({
        success: false,
        error: 'Language and filename are required'
      }, { status: 400 })
    }

    // Validate language
    const validLanguages = ['python', 'javascript', 'java']
    if (!validLanguages.includes(language.toLowerCase())) {
      return NextResponse.json({
        success: false,
        error: 'Invalid language specified'
      }, { status: 400 })
    }

    // Construct file path
    const filePath = join(process.cwd(), 'sdks', language.toLowerCase(), filename)
    
    try {
      // Read the file
      const fileContent = await readFile(filePath, 'utf-8')
      
      // Set appropriate headers
      const headers = new Headers()
      headers.set('Content-Type', getContentType(language.toLowerCase(), filename))
      headers.set('Content-Disposition', `attachment; filename="${filename}"`)
      
      return new NextResponse(fileContent, {
        status: 200,
        headers
      })
    } catch (fileError) {
      console.error('File not found:', filePath)
      return NextResponse.json({
        success: false,
        error: 'SDK file not found'
      }, { status: 404 })
    }

  } catch (error) {
    console.error('Error serving SDK file:', error)
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

function getContentType(language: string, filename: string): string {
  const extension = filename.split('.').pop()?.toLowerCase()
  
  switch (extension) {
    case 'py':
      return 'text/x-python'
    case 'js':
      return 'application/javascript'
    case 'java':
      return 'text/x-java-source'
    case 'json':
      return 'application/json'
    case 'md':
      return 'text/markdown'
    default:
      return 'text/plain'
  }
}