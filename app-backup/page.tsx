"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Zap, Globe, Shield, Code, Database, Users, TrendingUp } from "lucide-react"
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  const stats = [
    { title: "Countries Covered", value: "51", icon: Globe },
    { title: "Regulatory Categories", value: "9+", icon: Shield },
    { title: "Core Modules", value: "20", icon: Code },
    { title: "Knowledge Objects", value: "500+", icon: Database },
    { title: "Agent Packs", value: "8", icon: Users },
    { title: "System Uptime", value: "99.99%", icon: TrendingUp }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">GOSRT</h1>
              <p className="text-xl text-gray-600">Global OS for Regulatory Technology</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                onClick={() => router.push('/demo')}
              >
                <Zap className="w-4 h-4 mr-2" />
                View AI Demo
              </Button>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="px-3 py-1">
                  Enterprise
                </Badge>
                <Badge variant="secondary" className="px-3 py-1">
                  Live
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="border-b border-gray-200 pt-4"></div>
          
          <p className="text-lg text-gray-600 max-w-3xl">
            Turn every automated decision in regulated industries into signed, explainable, auditable software artifacts—grounded in live regulations across 51 countries and 9+ categories.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white shadow-md hover:shadow-lg transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">GOSRT AI Platform</h2>
            <p className="text-lg text-gray-600">
              Comprehensive regulatory technology platform with 20 core modules for automated compliance
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Knowledge Core", desc: "500+ regulatory intelligence objects", color: "bg-blue-100" },
              { title: "Compliance DSL", desc: "Declarative regulatory language", color: "bg-green-100" },
              { title: "Decision Bundles", desc: "Cryptographically signed decisions", color: "bg-purple-100" },
              { title: "ZK Proofs", desc: "Zero-knowledge compliance proofs", color: "bg-indigo-100" },
              { title: "Sync SLA", desc: "99.9% uptime guarantee", color: "bg-cyan-100" },
              { title: "Cross-Domain Workflows", desc: "Multi-agent regulatory workflows", color: "bg-teal-100" }
            ].map((item, index) => (
              <Card key={index} className={`${item.color} border-0`}>
                <CardHeader>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Experience the Future?</h3>
          <p className="text-gray-600 mb-6">
            Click the "View AI Demo" button above to see how GOSRT AI transforms regulatory compliance.
          </p>
        </div>
      </div>
    </div>
  )
}