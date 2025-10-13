"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Shield, 
  Globe, 
  Code, 
  FileText, 
  Users, 
  BarChart3, 
  Database,
  Zap,
  Lock,
  Search,
  TrendingUp,
  Download,
  CheckCircle,
  Cpu,
  Box,
  Server,
  Play,
  Gavel,
  Scale,
  Network,
  Heart,
  Activity,
  Target,
  Building,
  Cloud,
  ShieldCheck,
  Layers,
  GitBranch,
  RefreshCw,
  AlertTriangle,
  Eye,
  Edit,
  Copy,
  Settings,
  Rocket,
  Crown,
  Star,
  Diamond,
  Award,
  Fingerprint,
  BookOpen,
  Key,
  Link,
  Workflow,
  Archive,
  FolderOpen,
  HardDrive,
  CloudDownload,
  Upload,
  Filter,
  Sliders,
  Wrench,
  Hammer,
  Construction,
  Factory,
  Cog,
  Settings2,
  UserCheck,
  Users2,
  UserPlus,
  ShieldAlert,
  FileCheck,
  FileSignature,
  FileQuestion,
  FileX,
  FilePlus,
  FileMinus,
  FileSearch,
  FileText as FileTextIcon,
  File,
  Folder,
  FolderOpen as FolderOpenIcon,
  FolderLock,
  FolderInput,
  FolderOutput,
  FolderSymlink,
  FolderX,
  FolderCheck,
  FolderDown,
  FolderUp,
  FolderHeart,
  FolderCog,
  Store
} from "lucide-react"

interface ModuleCardProps {
  title: string
  description: string
  icon: any
  color: string
  badge: string
  badgeColor: string
  buttonText: string
  buttonColor: string
  onClick: () => void
}

const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  description,
  icon: Icon,
  color,
  badge,
  badgeColor,
  buttonText,
  buttonColor,
  onClick
}) => {
  return (
    <Card className="h-full hover:shadow-2xl transition-all duration-300 border-0 shadow-xl group hover:scale-105">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className={`p-4 rounded-2xl ${color} bg-opacity-10 group-hover:bg-opacity-20 transition-all`}>
            <Icon className={`h-7 w-7 ${color}`} />
          </div>
          <Badge className={`${badgeColor} text-white border-0 shadow-sm text-sm px-3 py-1`}>
            {badge}
          </Badge>
        </div>
        <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors leading-tight">
          {title}
        </CardTitle>
        <CardDescription className="text-base text-gray-600 leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        <Button 
          onClick={onClick}
          className={`w-full py-3 ${buttonColor} text-white border-0 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 font-bold text-base`}
        >
          {buttonText}
        </Button>
      </CardContent>
    </Card>
  )
}

export function ElegantModuleCards({ onModuleClick }: { onModuleClick: (module: string) => void }) {
  const modules = [
    {
      id: "knowledge",
      title: "Knowledge Core",
      description: "Central repository of regulatory intelligence with 500+ knowledge objects across 51 countries",
      icon: Database,
      color: "text-blue-600",
      badge: "Core",
      badgeColor: "bg-blue-600",
      buttonText: "Browse Knowledge",
      buttonColor: "bg-blue-600 hover:bg-blue-700"
    },
    {
      id: "dsl",
      title: "Compliance DSL",
      description: "Declarative language for expressing regulatory rules with WHEN-THEN syntax",
      icon: Code,
      color: "text-emerald-600",
      badge: "Language",
      badgeColor: "bg-emerald-600",
      buttonText: "Write DSL",
      buttonColor: "bg-emerald-600 hover:bg-emerald-700"
    },
    {
      id: "bundles",
      title: "Decision Bundles",
      description: "Cryptographically signed compliance decisions with zero-knowledge proofs",
      icon: FileSignature,
      color: "text-purple-600",
      badge: "Secure",
      badgeColor: "bg-purple-600",
      buttonText: "View Bundles",
      buttonColor: "bg-purple-600 hover:bg-purple-700"
    },
    {
      id: "proofs",
      title: "ZK Proofs",
      description: "Zero-knowledge compliance proofs ensuring privacy and auditability",
      icon: Shield,
      color: "text-indigo-600",
      badge: "Privacy",
      badgeColor: "bg-indigo-600",
      buttonText: "Verify Proofs",
      buttonColor: "bg-indigo-600 hover:bg-indigo-700"
    },
    {
      id: "sync",
      title: "Sync SLA",
      description: "Real-time regulatory feed synchronization with 99.9% uptime guarantee",
      icon: RefreshCw,
      color: "text-cyan-600",
      badge: "Live",
      badgeColor: "bg-cyan-600",
      buttonText: "Monitor Sync",
      buttonColor: "bg-cyan-600 hover:bg-cyan-700"
    },
    {
      id: "workflows",
      title: "Cross-Domain Workflows",
      description: "Multi-agent regulatory workflows spanning different compliance domains",
      icon: Workflow,
      color: "text-teal-600",
      badge: "Multi-Agent",
      badgeColor: "bg-teal-600",
      buttonText: "Execute Workflow",
      buttonColor: "bg-teal-600 hover:bg-teal-700"
    },
    {
      id: "marketplace",
      title: "Marketplace",
      description: "Exchange compliance assets, DSL rules, and agent packs with community ratings",
      icon: Store,
      color: "text-orange-600",
      badge: "Exchange",
      badgeColor: "bg-orange-600",
      buttonText: "Browse Market",
      buttonColor: "bg-orange-600 hover:bg-orange-700"
    },
    {
      id: "chaos",
      title: "Chaos Testing",
      description: "Adversarial testing and fault injection for regulatory system resilience",
      icon: AlertTriangle,
      color: "text-red-600",
      badge: "Resilience",
      badgeColor: "bg-red-600",
      buttonText: "Run Tests",
      buttonColor: "bg-red-600 hover:bg-red-700"
    },
    {
      id: "regulator",
      title: "Regulator Sandbox",
      description: "Co-creation environment for regulatory testing and validation",
      icon: Building,
      color: "text-amber-600",
      badge: "Sandbox",
      badgeColor: "bg-amber-600",
      buttonText: "Enter Sandbox",
      buttonColor: "bg-amber-600 hover:bg-amber-700"
    },
    {
      id: "agents",
      title: "Agent Packs",
      description: "8 domain-specific AI agents for commercial banking, payments, insurance, and more",
      icon: Users,
      color: "text-lime-600",
      badge: "AI Agents",
      badgeColor: "bg-lime-600",
      buttonText: "Deploy Agents",
      buttonColor: "bg-lime-600 hover:bg-lime-700"
    },
    {
      id: "coverage",
      title: "Regulatory Coverage",
      description: "Comprehensive coverage analysis across 51 countries and 9+ regulatory categories",
      icon: Target,
      color: "text-green-600",
      badge: "Coverage",
      badgeColor: "bg-green-600",
      buttonText: "Analyze Coverage",
      buttonColor: "bg-green-600 hover:bg-green-700"
    },
    {
      id: "generator",
      title: "Asset Generator",
      description: "Auto-generate Dockerized microservices and SDK connectors from DSL rules",
      icon: Cpu,
      color: "text-violet-600",
      badge: "Generator",
      badgeColor: "bg-violet-600",
      buttonText: "Generate Assets",
      buttonColor: "bg-violet-600 hover:bg-violet-700"
    },
    {
      id: "governance",
      title: "Governance Layer",
      description: "CAB approval workflows, RACI role assignments, and regulatory co-signing",
      icon: Gavel,
      color: "text-fuchsia-600",
      badge: "Governance",
      badgeColor: "bg-fuchsia-600",
      buttonText: "Manage Governance",
      buttonColor: "bg-fuchsia-600 hover:bg-fuchsia-700"
    },
    {
      id: "co-creation",
      title: "Co-Creation",
      description: "Regulator co-creation layer for collaborative standard development",
      icon: Crown,
      color: "text-pink-600",
      badge: "Collaborative",
      badgeColor: "bg-pink-600",
      buttonText: "Co-Create",
      buttonColor: "bg-pink-600 hover:bg-pink-700"
    },
    {
      id: "glassbox",
      title: "Glassbox Standard",
      description: "Open specification portal for GOSRT AI Standard v1.0 documentation",
      icon: BookOpen,
      color: "text-rose-600",
      badge: "Open",
      badgeColor: "bg-rose-600",
      buttonText: "View Spec",
      buttonColor: "bg-rose-600 hover:bg-rose-700"
    },
    {
      id: "asset-store",
      title: "Asset Store",
      description: "Immutable storage for compliance assets with version control and audit trails",
      icon: HardDrive,
      color: "text-sky-600",
      badge: "Storage",
      badgeColor: "bg-sky-600",
      buttonText: "Browse Assets",
      buttonColor: "bg-sky-600 hover:bg-sky-700"
    },
    {
      id: "risk-network",
      title: "Risk Network",
      description: "Federated risk exchange with privacy-preserving signal sharing",
      icon: Network,
      color: "text-stone-600",
      badge: "Network",
      badgeColor: "bg-stone-600",
      buttonText: "Join Network",
      buttonColor: "bg-stone-600 hover:bg-stone-700"
    },
    {
      id: "self-healing",
      title: "Self-Healing",
      description: "Automated system recovery and rule version management with champion-challenger",
      icon: Heart,
      color: "text-red-700",
      badge: "Auto-Recovery",
      badgeColor: "bg-red-700",
      buttonText: "Configure Healing",
      buttonColor: "bg-red-700 hover:bg-red-800"
    },
    {
      id: "resilience",
      title: "Resilience Engine",
      description: "Multi-model champion system with automated rollback and recovery capabilities",
      icon: ShieldCheck,
      color: "text-yellow-700",
      badge: "Resilient",
      badgeColor: "bg-yellow-700",
      buttonText: "Manage Resilience",
      buttonColor: "bg-yellow-700 hover:bg-yellow-800"
    },
    {
      id: "developer",
      title: "Developer Ecosystem",
      description: "Multi-language SDKs, documentation, and developer tools for GOSRT integration",
      icon: Code,
      color: "text-blue-700",
      badge: "Developer",
      badgeColor: "bg-blue-700",
      buttonText: "Developer Hub",
      buttonColor: "bg-blue-700 hover:bg-blue-800"
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
      {modules.map((module) => (
        <ModuleCard
          key={module.id}
          title={module.title}
          description={module.description}
          icon={module.icon}
          color={module.color}
          badge={module.badge}
          badgeColor={module.badgeColor}
          buttonText={module.buttonText}
          buttonColor={module.buttonColor}
          onClick={() => onModuleClick(module.id)}
        />
      ))}
    </div>
  )
}