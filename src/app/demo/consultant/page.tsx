"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Users, DollarSign, TrendingUp, Briefcase, Star, Clock } from "lucide-react"
import Link from "next/link"

export default function ConsultantDemo() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null)

  const workflows = [
    {
      id: "aml-quickstart",
      title: "AML QuickStart Package",
      description: "Complete AML compliance setup for fintechs",
      price: "$15,000",
      duration: "4 weeks",
      clients: 12,
      rating: 4.8,
      revenue: "40%",
      complexity: "Medium",
      category: "Compliance"
    },
    {
      id: "regulatory-sandbox",
      title: "Regulatory Sandbox Access",
      description: "Fast-track regulatory testing and approval",
      price: "$25,000",
      duration: "8 weeks",
      clients: 8,
      rating: 4.9,
      revenue: "45%",
      complexity: "High",
      category: "Strategy"
    },
    {
      id: "continuous-compliance",
      title: "Continuous Compliance Monitoring",
      description: "Ongoing compliance management and reporting",
      price: "$8,000/mo",
      duration: "Ongoing",
      clients: 15,
      rating: 4.7,
      revenue: "35%",
      complexity: "Low",
      category: "Managed Service"
    },
    {
      id: "gap-analysis",
      title: "Compliance Gap Analysis",
      description: "Comprehensive compliance assessment and roadmap",
      price: "$12,000",
      duration: "2 weeks",
      clients: 20,
      rating: 4.6,
      revenue: "30%",
      complexity: "Low",
      category: "Assessment"
    }
  ]

  const marketplaceStats = {
    totalWorkflows: 156,
    activeConsultants: 89,
    avgProjectValue: "$18,500",
    clientSatisfaction: "4.7/5",
    monthlyRevenue: "$2.4M",
    growthRate: "+23%"
  }

  const handleWorkflowSelect = (workflowId: string) => {
    setSelectedWorkflow(workflowId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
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
                <h1 className="text-2xl font-bold text-gray-900">Compliance Consultant Marketplace</h1>
                <p className="text-gray-600">Connect, collaborate, and grow your compliance practice</p>
              </div>
            </div>
            <Badge variant="secondary" className="px-4 py-2">
              Active Marketplace
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Marketplace Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <Briefcase className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{marketplaceStats.totalWorkflows}</div>
              <div className="text-xs text-gray-600">Workflows</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{marketplaceStats.activeConsultants}</div>
              <div className="text-xs text-gray-600">Consultants</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <DollarSign className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{marketplaceStats.avgProjectValue}</div>
              <div className="text-xs text-gray-600">Avg Project</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Star className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{marketplaceStats.clientSatisfaction}</div>
              <div className="text-xs text-gray-600">Satisfaction</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{marketplaceStats.monthlyRevenue}</div>
              <div className="text-xs text-gray-600">Monthly Revenue</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">{marketplaceStats.growthRate}</div>
              <div className="text-xs text-gray-600">Growth Rate</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Workflow Marketplace */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Featured Compliance Workflows</CardTitle>
                <CardDescription>
                  Pre-built compliance workflows ready for deployment with your clients
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {workflows.map((workflow) => (
                    <Card 
                      key={workflow.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedWorkflow === workflow.id ? 'ring-2 ring-purple-500' : ''
                      }`}
                      onClick={() => handleWorkflowSelect(workflow.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="font-semibold text-lg">{workflow.title}</h4>
                              <Badge variant="outline" className="text-xs">{workflow.category}</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{workflow.description}</p>
                            <div className="flex items-center space-x-4 text-sm">
                              <div className="flex items-center space-x-1">
                                <DollarSign className="w-4 h-4 text-green-600" />
                                <span className="font-medium">{workflow.price}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4 text-blue-600" />
                                <span>{workflow.duration}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Users className="w-4 h-4 text-purple-600" />
                                <span>{workflow.clients} clients</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            <div className="flex items-center space-x-1 mb-1">
                              <Star className="w-4 h-4 text-yellow-500" />
                              <span className="font-medium">{workflow.rating}</span>
                            </div>
                            <div className="text-sm text-gray-600">{workflow.revenue} revenue</div>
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
            {/* Consultant Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Consultant Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Star className="w-4 h-4 text-yellow-500 mr-2 mt-0.5" />
                    <span className="text-sm">Access to premium workflows</span>
                  </li>
                  <li className="flex items-start">
                    <DollarSign className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Revenue sharing opportunities</span>
                  </li>
                  <li className="flex items-start">
                    <Users className="w-4 h-4 text-blue-500 mr-2 mt-0.5" />
                    <span className="text-sm">Client acquisition support</span>
                  </li>
                  <li className="flex items-start">
                    <Briefcase className="w-4 h-4 text-purple-500 mr-2 mt-0.5" />
                    <span className="text-sm">Professional development</span>
                  </li>
                  <li className="flex items-start">
                    <TrendingUp className="w-4 h-4 text-indigo-500 mr-2 mt-0.5" />
                    <span className="text-sm">Market insights & analytics</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Revenue Model */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Revenue Model</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-sm font-medium text-green-800">Workflow Sales</div>
                  <div className="text-xs text-green-600">40% commission on all sales</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-sm font-medium text-blue-800">Implementation Services</div>
                  <div className="text-xs text-blue-600">70% of service fees</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="text-sm font-medium text-purple-800">Ongoing Support</div>
                  <div className="text-xs text-purple-600">50% of recurring revenue</div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full" size="sm">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Browse Workflows
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <Users className="w-4 h-4 mr-2" />
                  Find Clients
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <DollarSign className="w-4 h-4 mr-2" />
                  View Earnings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}