"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Users, Shield, Briefcase, TrendingUp, Clock, DollarSign } from "lucide-react"
import Link from "next/link"
import { BackToGOSRTButton } from "../components/BackToGOSRTButton"

export default function DemoPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)

  const roles = [
    {
      id: "fintech",
      title: "FinTech Company",
      description: "See how AML compliance transforms from months to minutes",
      icon: Briefcase,
      color: "bg-blue-600",
      features: ["Automated AML Workflow", "Real-time Evidence Generation", "90% Time Savings"]
    },
    {
      id: "regulator",
      title: "Regulatory Authority",
      description: "Experience real-time supervision and risk monitoring",
      icon: Shield,
      color: "bg-green-600",
      features: ["Live Risk Heatmaps", "Automated Compliance Verification", "Enhanced Oversight"]
    },
    {
      id: "consultant",
      title: "Compliance Consultant",
      description: "Explore workflow marketplace and revenue opportunities",
      icon: Users,
      color: "bg-purple-600",
      features: ["Workflow Marketplace", "Revenue Sharing Models", "Client Management"]
    }
  ]

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <BackToGOSRTButton />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">GOSRT AI Demo Platform</h1>
                <p className="text-lg text-gray-600 mt-1">Experience the future of regulatory compliance</p>
              </div>
            </div>
            <Badge variant="secondary" className="px-4 py-2">
              <TrendingUp className="w-4 h-4 mr-2" />
              Live Demo
            </Badge>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Compliance in Minutes, Not Months
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Witness the transformation of regulatory compliance through AI-powered automation. 
            From static rules to living compliance systems that adapt in real-time.
          </p>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Clock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-blue-600">90%</div>
                <div className="text-sm text-gray-600">Time Savings</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-green-600">60%</div>
                <div className="text-sm text-gray-600">Cost Reduction</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Shield className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-purple-600">100%</div>
                <div className="text-sm text-gray-600">Audit Coverage</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Role Selection */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Choose Your Perspective
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((role) => (
              <Card 
                key={role.id} 
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedRole === role.id ? 'ring-2 ring-blue-500 shadow-lg' : ''
                }`}
                onClick={() => handleRoleSelect(role.id)}
              >
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 ${role.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <role.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {role.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        {selectedRole && (
          <div className="text-center">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Experience the Demo?
              </h3>
              <p className="text-gray-600 mb-6">
                Click below to start your personalized demo journey and see how GOSRT AI transforms compliance for {roles.find(r => r.id === selectedRole)?.title.toLowerCase()}.
              </p>
              <Link href={`/demo/${selectedRole}`}>
                <Button size="lg" className="px-8 py-3 text-lg">
                  Start Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/demo/disruption">
                <Button variant="outline" size="lg" className="px-8 py-3 text-lg mt-4">
                  View Disruption Analysis
                  <TrendingUp className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}