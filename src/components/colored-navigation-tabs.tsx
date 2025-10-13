"use client"

import { cn } from "@/lib/utils"
import { 
  Home, 
  Database, 
  Code, 
  FileSignature, 
  Shield, 
  RefreshCw, 
  Workflow, 
  Store, 
  AlertTriangle, 
  Building, 
  Users, 
  Target, 
  Cpu, 
  Gavel, 
  Crown, 
  BookOpen, 
  HardDrive, 
  Network, 
  Heart, 
  ShieldCheck,
  Calculator,
  DollarSign,
  FileText
} from "lucide-react"

interface ColoredTabProps {
  value: string
  children: React.ReactNode
  className?: string
}

const moduleColors: Record<string, string> = {
  overview: "bg-gray-600 hover:bg-gray-700 text-white",
  knowledge: "bg-blue-600 hover:bg-blue-700 text-white",
  dsl: "bg-emerald-600 hover:bg-emerald-700 text-white",
  bundles: "bg-purple-600 hover:bg-purple-700 text-white",
  proofs: "bg-indigo-600 hover:bg-indigo-700 text-white",
  sync: "bg-cyan-600 hover:bg-cyan-700 text-white",
  workflows: "bg-teal-600 hover:bg-teal-700 text-white",
  marketplace: "bg-orange-600 hover:bg-orange-700 text-white",
  chaos: "bg-red-600 hover:bg-red-700 text-white",
  regulator: "bg-amber-600 hover:bg-amber-700 text-white",
  agents: "bg-lime-600 hover:bg-lime-700 text-white",
  coverage: "bg-green-600 hover:bg-green-700 text-white",
  generator: "bg-violet-600 hover:bg-violet-700 text-white",
  governance: "bg-fuchsia-600 hover:bg-fuchsia-700 text-white",
  "co-creation": "bg-pink-600 hover:bg-pink-700 text-white",
  glassbox: "bg-rose-600 hover:bg-rose-700 text-white",
  "asset-store": "bg-sky-600 hover:bg-sky-700 text-white",
  "risk-network": "bg-stone-600 hover:bg-stone-700 text-white",
  "self-healing": "bg-red-700 hover:bg-red-800 text-white",
  resilience: "bg-yellow-700 hover:bg-yellow-800 text-white",
  developer: "bg-blue-700 hover:bg-blue-800 text-white",
  pricing: "bg-green-700 hover:bg-green-800 text-white",
  documentation: "bg-slate-600 hover:bg-slate-700 text-white",
  "dialog-test": "bg-purple-700 hover:bg-purple-800 text-white"
}

const activeModuleColors: Record<string, string> = {
  overview: "bg-gray-700 text-white",
  knowledge: "bg-blue-700 text-white",
  dsl: "bg-emerald-700 text-white",
  bundles: "bg-purple-700 text-white",
  proofs: "bg-indigo-700 text-white",
  sync: "bg-cyan-700 text-white",
  workflows: "bg-teal-700 text-white",
  marketplace: "bg-orange-700 text-white",
  chaos: "bg-red-700 text-white",
  regulator: "bg-amber-700 text-white",
  agents: "bg-lime-700 text-white",
  coverage: "bg-green-700 text-white",
  generator: "bg-violet-700 text-white",
  governance: "bg-fuchsia-700 text-white",
  "co-creation": "bg-pink-700 text-white",
  glassbox: "bg-rose-700 text-white",
  "asset-store": "bg-sky-700 text-white",
  "risk-network": "bg-stone-700 text-white",
  "self-healing": "bg-red-800 text-white",
  resilience: "bg-yellow-800 text-white",
  developer: "bg-blue-800 text-white",
  pricing: "bg-green-800 text-white",
  documentation: "bg-slate-700 text-white",
  "dialog-test": "bg-purple-800 text-white"
}

const moduleIcons: Record<string, React.ComponentType<any>> = {
  overview: Home,
  knowledge: Database,
  dsl: Code,
  bundles: FileSignature,
  proofs: Shield,
  sync: RefreshCw,
  workflows: Workflow,
  marketplace: Store,
  chaos: AlertTriangle,
  regulator: Building,
  agents: Users,
  coverage: Target,
  generator: Cpu,
  governance: Gavel,
  "co-creation": Crown,
  glassbox: BookOpen,
  "asset-store": HardDrive,
  "risk-network": Network,
  "self-healing": Heart,
  resilience: ShieldCheck,
  developer: Code,
  pricing: DollarSign,
  documentation: FileText,
  "dialog-test": Shield
}

export function ColoredTab({ value, children, className }: ColoredTabProps) {
  return (
    <div
      className={cn(
        "whitespace-nowrap px-4 py-2 rounded-lg font-semibold transition-all duration-200 cursor-pointer",
        "border-2 border-transparent hover:border-white/20",
        "shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
        "flex items-center gap-2",
        moduleColors[value] || "bg-gray-600 hover:bg-gray-700 text-white",
        className
      )}
      data-state="inactive"
      onClick={() => {
        // Find the parent Tabs component and trigger value change
        const tabElement = document.querySelector(`[data-state="active"][value="${value}"]`) as HTMLElement
        if (tabElement) {
          tabElement.click()
        } else {
          // Fallback: trigger click on the actual tab
          const actualTab = document.querySelector(`[value="${value}"]`) as HTMLElement
          if (actualTab) {
            actualTab.click()
          }
        }
      }}
    >
      {children}
    </div>
  )
}

export function ColoredNavigationTabs({ activeTab, onTabChange }: { 
  activeTab: string; 
  onTabChange: (tab: string) => void 
}) {
  const tabs = [
    { value: "overview", label: "Overview", icon: Home },
    { value: "knowledge", label: "Knowledge Core", icon: Database },
    { value: "dsl", label: "Compliance DSL", icon: Code },
    { value: "bundles", label: "Decision Bundles", icon: FileSignature },
    { value: "proofs", label: "ZK Proofs", icon: Shield },
    { value: "sync", label: "Sync SLA", icon: RefreshCw },
    { value: "workflows", label: "Workflows", icon: Workflow },
    { value: "marketplace", label: "Marketplace", icon: Store },
    { value: "chaos", label: "Chaos Tests", icon: AlertTriangle },
    { value: "regulator", label: "Regulator", icon: Building },
    { value: "agents", label: "Agent Packs", icon: Users },
    { value: "coverage", label: "Coverage", icon: Target },
    { value: "generator", label: "Generator", icon: Cpu },
    { value: "governance", label: "Governance", icon: Gavel },
    { value: "co-creation", label: "Co-Creation", icon: Crown },
    { value: "glassbox", label: "Glassbox", icon: BookOpen },
    { value: "asset-store", label: "Asset Store", icon: HardDrive },
    { value: "risk-network", label: "Risk Network", icon: Network },
    { value: "self-healing", label: "Self-Healing", icon: Heart },
    { value: "resilience", label: "Resilience", icon: ShieldCheck },
    { value: "pricing", label: "Pricing", icon: DollarSign },
    { value: "documentation", label: "Documentation", icon: FileText },
    { value: "dialog-test", label: "Dialog Test", icon: Shield }
  ]

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-3 justify-center p-6 bg-white/95 backdrop-blur-sm rounded-2xl border-2 border-white/20 shadow-2xl">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <div
              key={tab.value}
              className={cn(
                "whitespace-nowrap px-5 py-3 rounded-xl font-bold transition-all duration-300 cursor-pointer",
                "border-2 border-transparent hover:border-white/30",
                "shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105",
                "flex items-center gap-3 min-w-max",
                "text-base",
                activeTab === tab.value 
                  ? (activeModuleColors[tab.value] || "bg-gray-700 text-white")
                  : (moduleColors[tab.value] || "bg-gray-600 hover:bg-gray-700 text-white")
              )}
              onClick={() => onTabChange(tab.value)}
            >
              <Icon className="w-5 h-5" />
              <span className="font-semibold">{tab.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}