"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Shield, TrendingUp, AlertTriangle, CheckCircle, Eye, Activity } from "lucide-react"
import Link from "next/link"

export default function RegulatorDemo() {
  const [selectedView, setSelectedView] = useState("overview")

  const riskData = [
    { institution: "Global Bank Corp", riskLevel: "High", score: 85, issues: 12, status: "monitoring" },
    { institution: "Metro Financial", riskLevel: "Medium", score: 62, issues: 5, status: "review" },
    { institution: "City Trust Bank", riskLevel: "Low", score: 28, issues: 1, status: "compliant" },
    { institution: "Digital Finance Ltd", riskLevel: "High", score: 91, issues: 18, status: "monitoring" },
    { institution: "Regional Banking Co", riskLevel: "Medium", score: 58, issues: 4, status: "review" }
  ]

  const complianceMetrics = {
    totalInstitutions: 156,
    highRisk: 12,
    mediumRisk: 34,
    lowRisk: 110,
    avgComplianceScore: 73.5,
    issuesResolved: 89
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "High": return "bg-red-500"
      case "Medium": return "bg-yellow-500"
      case "Low": return "bg-green-500"
      default: return "bg-gray-500"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "monitoring":
        return <Badge variant="destructive">Under Monitoring</Badge>
      case "review":
        return <Badge variant="secondary">Under Review</Badge>
      case "compliant":
        return <Badge variant="default" className="bg-green-100 text-green-800">Compliant</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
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
                <h1 className="text-2xl font-bold text-gray-900">Regulatory Oversight Dashboard</h1>
                <p className="text-gray-600">Real-time monitoring and compliance supervision</p>
              </div>
            </div>
            <Badge variant="secondary" className="px-4 py-2">
              Live Monitoring
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{complianceMetrics.totalInstitutions}</div>
              <div className="text-xs text-gray-600">Total Institutions</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-red-600">{complianceMetrics.highRisk}</div>
              <div className="text-xs text-gray-600">High Risk</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-600">{complianceMetrics.mediumRisk}</div>
              <div className="text-xs text-gray-600">Medium Risk</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">{complianceMetrics.lowRisk}</div>
              <div className="text-xs text-gray-600">Low Risk</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Activity className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{complianceMetrics.avgComplianceScore}%</div>
              <div className="text-xs text-gray-600">Avg Score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Eye className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{complianceMetrics.issuesResolved}</div>
              <div className="text-xs text-gray-600">Issues Resolved</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Dashboard */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Real-time Risk Heatmap</CardTitle>
                <CardDescription>
                  Live monitoring of all regulated institutions with AI-powered risk assessment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {riskData.map((institution, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className={`w-4 h-4 rounded-full ${getRiskColor(institution.riskLevel)}`} />
                            <div>
                              <h4 className="font-semibold">{institution.institution}</h4>
                              <p className="text-sm text-gray-600">Risk Score: {institution.score}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <div className="text-sm font-medium">{institution.issues} issues</div>
                              <div className="text-xs text-gray-600">{institution.riskLevel} Risk</div>
                            </div>
                            {getStatusBadge(institution.status)}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Regulatory Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-medium">Global Bank Corp</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Escalated to monitoring - High risk detected</p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm font-medium">Metro Financial</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Under review - 5 issues identified</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">City Trust Bank</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Compliance verified - All clear</p>
                </div>
              </CardContent>
            </Card>

            {/* Supervisor Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Supervisor Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Real-time risk monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Automated compliance scoring</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Early warning system</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Evidence-based oversight</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Reduced manual reviews</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Data Freshness</span>
                  <Badge variant="default" className="bg-green-100 text-green-800">Live</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">AI Processing</span>
                  <Badge variant="default" className="bg-green-100 text-green-800">Active</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Alert System</span>
                  <Badge variant="default" className="bg-green-100 text-green-800">Armed</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}