"use client"

import { useSearchParams } from "next/navigation"

interface NigeriaPitchContentProps {
  onParamsReady: (architect: boolean) => void
}

export function NigeriaPitchContent({ onParamsReady }: NigeriaPitchContentProps) {
  const searchParams = useSearchParams()
  
  // Set architect access based on URL parameter
  const architectParam = searchParams.get('architect')
  const isArchitect = architectParam !== null ? 
    (architectParam === 'true' || architectParam === '1') : 
    true
  
  // Pass params to parent
  onParamsReady(isArchitect)
  
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
        <p>Loading Nigeria pitch...</p>
      </div>
    </div>
  )
}