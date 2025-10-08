"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Home } from "lucide-react"
import Link from "next/link"

interface BackToGOSRTButtonProps {
  className?: string
}

export function BackToGOSRTButton({ className = "" }: BackToGOSRTButtonProps) {
  return (
    <Link href="/">
      <Button variant="outline" size="sm" className={`flex items-center space-x-2 ${className}`}>
        <ArrowLeft className="w-4 h-4" />
        <Home className="w-4 h-4" />
        <span>Back to GOSRT Platform</span>
      </Button>
    </Link>
  )
}