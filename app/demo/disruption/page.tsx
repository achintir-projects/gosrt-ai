"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Clock, DollarSign, Shield, TrendingUp, AlertTriangle, CheckCircle, Briefcase, Users } from "lucide-react"
import Link from "next/link"

export default function DisruptionDemo() {
  const comparisonData = [
    {
      aspect: "Time to Compliance",
      traditional: { value: "3-6 months", description: "Manual processes, multiple reviews", icon: Clock },
      gosrt: { value: "3-5 minutes", description: "Automated workflow, real-time processing", icon: Clock }
    },
    {
      aspect: "Cost",
      traditional: { value: "$500K+", description: "High labor costs, multiple consultants", icon: DollarSign },
      gosrt: { value: "$50K-", description: "90% reduction, minimal human intervention", icon: DollarSign }
    },
    {
      aspect: "Audit Trail",
      traditional: { value: "Partial", description: "Manual documentation, gaps in evidence", icon: Shield },
      gosrt: { value: "Complete", description: "Automated, cryptographically signed", icon: Shield }
    },
    {
      aspect: "Adaptability",
      traditional: { value: "Static", description: "Rigid rules, slow to update", icon: TrendingUp },
      gosrt: { value: "Dynamic", description: "Living compliance, real-time updates", icon: TrendingUp }
    },
    {
      aspect: "Risk Coverage",
      traditional: { value: "Limited", description: "Reactive approach, delayed detection", icon: AlertTriangle },
      gosrt: { value: "Comprehensive", description: "Proactive monitoring, early warnings", icon: AlertTriangle }
    },
    {
      aspect: "Regulatory Trust",
      traditional: { value: "Variable", description: "Inconsistent, verification challenges", icon: CheckCircle },
      gosrt: { value: "High", description: "Verifiable, transparent, explainable", icon: CheckCircle }
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/demo">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Demo
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">The Compliance Disruption</h1>
                <p className="text-gray-600">Traditional vs GOSRT AI - A paradigm shift in regulatory compliance</p>
              </div>
            </div>
            <Badge variant="secondary" className="px-4 py-2">
              Disruption Analysis
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            From Static Rules to Living Compliance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            GOSRT AI represents a fundamental shift in how regulatory compliance is achieved, 
            monitored, and maintained across the financial ecosystem.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Traditional Column */}
          <div className="space-y-6">
            <Card className="border-red-200 bg-red-50">
              <CardHeader className="text-center">
                <CardTitle className="text-xl text-red-800">Traditional Compliance</CardTitle>
                <CardDescription className="text-red-600">The old way of doing things</CardDescription>
              </CardHeader>
            </Card>
            
            {comparisonData.map((item, index) => (
              <Card key={index} className="border-red-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-700">{item.aspect}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3">
                    <item.traditional.icon className="w-6 h-6 text-red-600" />
                    <div>
                      <div className="font-semibold text-red-800">{item.traditional.value}</div>
                      <div className="text-xs text-gray-600">{item.traditional.description}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* VS Column */}
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-blue-500 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">VS</div>
              <div className="text-sm text-gray-600 mt-2">The Disruption</div>
            </div>
          </div>

          {/* GOSRT Column */}
          <div className="space-y-6">
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader className="text-center">
                <CardTitle className="text-xl text-blue-800">GOSRT AI</CardTitle>
                <CardDescription className="text-blue-600">The future of compliance</CardDescription>
              </CardHeader>
            </Card>
            
            {comparisonData.map((item, index) => (
              <Card key={index} className="border-blue-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-700">{item.aspect}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3">
                    <item.gosrt.icon className="w-6 h-6 text-blue-600" />
                    <div>
                      <div className="font-semibold text-blue-800">{item.gosrt.value}</div>
                      <div className="text-xs text-gray-600">{item.gosrt.description}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Disruption Points */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Key Disruption Points</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Time Compression</h3>
                <p className="text-sm text-gray-600">From months to minutes - 99% reduction in compliance timeline</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Cost Disruption</h3>
                <p className="text-sm text-gray-600">90% reduction in compliance costs through automation</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Evidence Revolution</h3>
                <p className="text-sm text-gray-600">Automated, cryptographically signed audit trails</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Living Compliance</h3>
                <p className="text-sm text-gray-600">Dynamic systems that adapt to regulatory changes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Experience the Future?
            </h3>
            <p className="text-gray-600 mb-6">
              Choose your role below to see how GOSRT AI transforms compliance for your specific needs.
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/demo/fintech">
                <Button className="px-6 py-3">
                  <Briefcase className="w-4 h-4 mr-2" />
                  FinTech Demo
                </Button>
              </Link>
              <Link href="/demo/regulator">
                <Button variant="outline" className="px-6 py-3">
                  <Shield className="w-4 h-4 mr-2" />
                  Regulator Demo
                </Button>
              </Link>
              <Link href="/demo/consultant">
                <Button variant="outline" className="px-6 py-3">
                  <Users className="w-4 h-4 mr-2" />
                  Consultant Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}