"use client"

import { useSearchParams, useParams } from "next/navigation"

interface CountryPitchContentProps {
  onParamsReady: (country: string, architect: boolean) => void
}

export function CountryPitchContent({ onParamsReady }: CountryPitchContentProps) {
  const searchParams = useSearchParams()
  const params = useParams()
  
  // Get country from URL parameter or path
  const countryParam = searchParams.get('country') || params.country as string
  const architectParam = searchParams.get('architect')
  
  // Set architect access based on URL parameter
  const isArchitect = architectParam !== null ? 
    (architectParam === 'true' || architectParam === '1') : 
    true
  
  // Pass params to parent
  onParamsReady(countryParam || 'nigeria', isArchitect)
  
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
        <p>Loading country pitch...</p>
      </div>
    </div>
  )
}