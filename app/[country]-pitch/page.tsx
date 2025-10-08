"use client"

import { useState } from "react"
import { NigeriaPitchPresentation } from "@/components/nigeria-pitch-presentation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Shield, 
  Globe, 
  Users, 
  TrendingUp, 
  Settings,
  ArrowLeft,
  Download,
  Share2,
  FileText,
  BarChart3,
  Cpu,
  CheckCircle
} from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

interface CountryPitchPageProps {
  isArchitect?: boolean
}

// Country-specific pitch data
const countryPitchData: Record<string, any> = {
  nigeria: {
    title: "GOSRT AI: Regulatory Compliance Augmentation for Nigeria",
    subtitle: "Transforming Regulatory Technology Through Intelligent Enhancement",
    currentSystems: {
      RegTech: {
        name: "CBN Regulatory Reporting System",
        capabilities: ["Manual reporting", "Static compliance checks", "Periodic submissions"],
        limitations: ["High manual effort", "Real-time monitoring gaps", "Limited predictive analytics"]
      },
      Payments: {
        name: "NIBSS Electronic Payment Platform",
        capabilities: ["Transaction processing", "Basic fraud detection", "Settlement services"],
        limitations: ["Reactive fraud detection", "Limited AML integration", "Manual compliance checks"]
      },
      "Crypto/Blockchain": {
        name: "SEC Digital Assets Framework",
        capabilities: ["Basic registration", "Manual oversight", "Limited monitoring"],
        limitations: ["No real-time monitoring", "Limited DSL integration", "Manual compliance"]
      },
      "DigitalBanking": {
        name: "CBN Digital Banking Guidelines",
        capabilities: ["Licensing framework", "Basic compliance", "Operational guidelines"],
        limitations: ["Static compliance", "Limited automation", "Manual reporting"]
      },
      Lending: {
        name: "CBN Lending Regulations Framework",
        capabilities: ["Interest rate monitoring", "Basic compliance", "Licensing"],
        limitations: ["Manual oversight", "Limited real-time monitoring", "Static rules"]
      },
      Insurance: {
        name: "NAICOM Insurance Regulatory System",
        capabilities: ["Licensing", "Basic compliance", "Financial monitoring"],
        limitations: ["Manual reporting", "Limited real-time oversight", "Static compliance"]
      },
      WealthTech: {
        name: "SEC Capital Markets Regulation",
        capabilities: ["Basic registration", "Compliance monitoring", "Licensing"],
        limitations: ["Manual processes", "Limited automation", "Static compliance rules"]
      }
    },
    gosrtAugmentation: {
      RegTech: {
        enhancement: "Intelligent Regulatory Compliance Engine",
        capabilities: ["Real-time DSL rule execution", "Predictive compliance analytics", "Automated reporting"],
        benefits: ["70% reduction in manual compliance effort", "Real-time violation detection", "Predictive risk assessment"]
      },
      Payments: {
        enhancement: "Smart Payment Compliance Guardian",
        capabilities: ["Real-time AML screening", "Intelligent fraud detection", "Automated compliance reporting"],
        benefits: ["95% faster fraud detection", "Automated regulatory reporting", "Reduced false positives"]
      },
      "Crypto/Blockchain": {
        enhancement: "Digital Assets Compliance Orchestrator",
        capabilities: ["Real-time transaction monitoring", "DSL-based compliance rules", "Automated regulatory reporting"],
        benefits: ["Real-time compliance monitoring", "Automated DSL rule execution", "Enhanced regulatory oversight"]
      },
      "DigitalBanking": {
        enhancement: "Digital Banking Compliance Optimizer",
        capabilities: ["Real-time compliance monitoring", "Automated regulatory reporting", "Intelligent risk assessment"],
        benefits: ["80% reduction in compliance overhead", "Real-time violation prevention", "Automated reporting"]
      },
      Lending: {
        enhancement: "Intelligent Lending Compliance Monitor",
        capabilities: ["Real-time interest rate monitoring", "Automated compliance checks", "Predictive risk analytics"],
        benefits: ["Real-time compliance monitoring", "Automated violation detection", "Reduced regulatory risk"]
      },
      Insurance: {
        enhancement: "Insurance Compliance Intelligence Platform",
        capabilities: ["Real-time solvency monitoring", "Automated compliance reporting", "Predictive risk assessment"],
        benefits: ["Real-time financial monitoring", "Automated compliance reporting", "Predictive risk insights"]
      },
      WealthTech: {
        enhancement: "Wealth Management Compliance Guardian",
        capabilities: ["Real-time suitability monitoring", "Automated compliance checks", "Intelligent risk assessment"],
        benefits: ["Real-time compliance monitoring", "Automated reporting", "Enhanced investor protection"]
      }
    },
    keyDisruptions: [
      {
        title: "From Manual to Automated",
        description: "Transforming manual compliance processes into intelligent, automated systems",
        impact: "70-90% reduction in manual compliance effort"
      },
      {
        title: "From Reactive to Predictive",
        description: "Shifting from reactive violation detection to predictive risk assessment",
        impact: "Early warning system for potential compliance issues"
      },
      {
        title: "From Static to Dynamic",
        description: "Moving from static compliance rules to dynamic DSL-based execution",
        impact: "Real-time rule adaptation and execution"
      },
      {
        title: "From Siloed to Integrated",
        description: "Breaking down regulatory silos through integrated compliance platform",
        impact: "Unified view across all regulatory domains"
      }
    ],
    implementationStrategy: {
      phases: [
        {
          name: "Phase 1: Foundation",
          duration: "3 Months",
          focus: "Core DSL integration with existing systems",
          deliverables: ["DSL rule engine deployment", "Basic system integration", "Initial training"]
        },
        {
          name: "Phase 2: Enhancement",
          duration: "3 Months",
          focus: "Advanced AI capabilities deployment",
          deliverables: ["Predictive analytics", "Advanced automation", "Enhanced reporting"]
        },
        {
          name: "Phase 3: Optimization",
          duration: "2 Months",
          focus: "Performance optimization and scaling",
          deliverables: ["Performance tuning", "Scaling to all institutions", "Advanced features"]
        }
      ],
      stakeholders: [
        "Central Bank of Nigeria (CBN)",
        "Securities and Exchange Commission (SEC)",
        "National Insurance Commission (NAICOM)",
        "Nigeria Inter-Bank Settlement System (NIBSS)",
        "Commercial Banks",
        "Fintech Companies",
        "Insurance Companies",
        "Digital Asset Platforms"
      ]
    },
    expectedOutcomes: {
      regulatory: [
        "Enhanced regulatory oversight capabilities",
        "Real-time compliance monitoring across all sectors",
        "Standardized regulatory reporting framework"
      ],
      institutional: [
        "70-90% reduction in compliance operational costs",
        "Real-time violation prevention and detection",
        "Improved risk management capabilities"
      ],
      national: [
        "Positioned as leader in regulatory technology",
        "Enhanced financial system stability",
        "Attractive destination for fintech investment"
      ]
    }
  },
  ghana: {
    title: "GOSRT AI: Banking Regulatory Enhancement for Ghana",
    subtitle: "Modernizing Ghana's Financial Regulatory Framework",
    currentSystems: {
      CentralBank: {
        name: "Bank of Ghana Regulatory System",
        capabilities: ["Monetary policy implementation", "Banking supervision", "Financial stability monitoring"],
        limitations: ["Manual reporting processes", "Limited real-time monitoring", "Reactive compliance"]
      },
      Payments: {
        name: "Ghana Interbank Payment System",
        capabilities: ["Payment processing", "Basic settlement", "Transaction monitoring"],
        limitations: ["Limited fraud detection", "Manual compliance checks", "Delayed reporting"]
      },
      Microfinance: {
        name: "Microfinance Regulatory Framework",
        capabilities: ["Licensing", "Basic supervision", "Financial reporting"],
        limitations: ["Limited oversight capacity", "Manual processes", "Inconsistent monitoring"]
      },
      Fintech: {
        name: "Fintech Innovation Sandbox",
        capabilities: ["Innovation testing", "Basic regulatory guidance", "Limited monitoring"],
        limitations: ["Reactive supervision", "Limited real-time oversight", "Manual compliance"]
      },
      AML: {
        name: "Ghana AML/CFT Framework",
        capabilities: ["Transaction monitoring", "Suspicious activity reporting", "Basic compliance"],
        limitations: ["Manual review processes", "Limited predictive analytics", "Delayed detection"]
      }
    },
    gosrtAugmentation: {
      CentralBank: {
        enhancement: "Intelligent Central Banking Platform",
        capabilities: ["Real-time monetary policy monitoring", "Predictive banking supervision", "Automated financial stability assessment"],
        benefits: ["85% faster regulatory response", "Enhanced monetary policy effectiveness", "Improved financial stability"]
      },
      Payments: {
        enhancement: "Smart Payment Ecosystem",
        capabilities: ["Real-time payment processing", "Intelligent fraud detection", "Automated regulatory reporting"],
        benefits: ["90% reduction in payment fraud", "Instant settlement capabilities", "Enhanced financial inclusion"]
      },
      Microfinance: {
        enhancement: "Microfinance Intelligence Platform",
        capabilities: ["Real-time portfolio monitoring", "Automated compliance checks", "Predictive risk assessment"],
        benefits: ["75% reduction in operational costs", "Enhanced financial inclusion", "Improved regulatory coverage"]
      },
      Fintech: {
        enhancement: "Fintech Regulatory Innovation Hub",
        capabilities: ["Real-time innovation monitoring", "Automated compliance assessment", "Dynamic regulatory sandbox"],
        benefits: ["Accelerated fintech innovation", "Enhanced consumer protection", "Balanced regulation"]
      },
      AML: {
        enhancement: "Advanced AML Intelligence System",
        capabilities: ["Real-time transaction monitoring", "Predictive risk scoring", "Automated suspicious activity detection"],
        benefits: ["95% faster fraud detection", "Reduced false positives", "Enhanced regulatory compliance"]
      }
    },
    keyDisruptions: [
      {
        title: "From Traditional to Digital",
        description: "Transforming Ghana's traditional banking regulation into digital-first oversight",
        impact: "85% faster regulatory processes"
      },
      {
        title: "From Manual to Intelligent",
        description: "Replacing manual compliance processes with AI-driven automation",
        impact: "80% reduction in manual effort"
      },
      {
        title: "From Reactive to Proactive",
        description: "Shifting from reactive supervision to proactive risk management",
        impact: "Early detection of 90% of potential risks"
      },
      {
        title: "From Fragmented to Unified",
        description: "Creating a unified regulatory framework across all financial sectors",
        impact: "Comprehensive financial ecosystem oversight"
      }
    ],
    implementationStrategy: {
      phases: [
        {
          name: "Phase 1: Central Bank Modernization",
          duration: "2 Months",
          focus: "Core banking regulatory systems enhancement",
          deliverables: ["Real-time monitoring deployment", "Automated reporting system", "Staff training"]
        },
        {
          name: "Phase 2: Payment Systems Enhancement",
          duration: "2 Months",
          focus: "Payment infrastructure and fraud detection modernization",
          deliverables: ["Smart payment platform", "Advanced fraud detection", "Regulatory integration"]
        },
        {
          name: "Phase 3: Ecosystem Integration",
          duration: "2 Months",
          focus: "Complete financial ecosystem integration and optimization",
          deliverables: ["Unified regulatory platform", "Advanced analytics", "Full deployment"]
        }
      ],
      stakeholders: [
        "Bank of Ghana",
        "Ghana Association of Bankers",
        "Ghana Microfinance Institutions Network",
        "Fintech Developers Association",
        "Financial Intelligence Centre",
        "Commercial Banks",
        "Rural and Community Banks",
        "Payment Service Providers"
      ]
    },
    expectedOutcomes: {
      regulatory: [
        "Enhanced regulatory oversight capabilities",
        "Real-time compliance monitoring across financial sector",
        "Modernized regulatory framework"
      ],
      institutional: [
        "65-85% reduction in compliance operational costs",
        "Real-time violation prevention and detection",
        "Improved risk management capabilities"
      ],
      national: [
        "Accelerated financial inclusion",
        "Enhanced financial system stability",
        "Positioned as fintech leader in West Africa"
      ]
    }
  },
  kenya: {
    title: "GOSRT AI: Fintech Regulatory Revolution for Kenya",
    subtitle: "Empowering Kenya's Digital Financial Services",
    currentSystems: {
      CentralBank: {
        name: "Central Bank of Kenya Regulatory Framework",
        capabilities: ["Monetary policy implementation", "Banking supervision", "Payment system oversight"],
        limitations: ["Traditional regulatory approach", "Limited real-time monitoring", "Manual compliance"]
      },
      MobileMoney: {
        name: "Mobile Money Regulatory System",
        capabilities: ["Mobile payment oversight", "Basic transaction monitoring", "Licensing"],
        limitations: ["Limited real-time oversight", "Manual fraud detection", "Reactive supervision"]
      },
      DigitalLending: {
        name: "Digital Lending Regulatory Framework",
        capabilities: ["Licensing", "Basic consumer protection", "Limited monitoring"],
        limitations: ["Limited oversight capacity", "Manual processes", "Inconsistent enforcement"]
      },
      Cryptocurrency: {
        name: "Cryptocurrency Regulatory Guidelines",
        capabilities: ["Basic registration", "Limited oversight", "Risk assessment"],
        limitations: ["No real-time monitoring", "Limited regulatory framework", "Manual compliance"]
      },
      CapitalMarkets: {
        name: "Capital Markets Authority System",
        capabilities: ["Market supervision", "Investor protection", "Basic compliance"],
        limitations: ["Traditional market oversight", "Limited real-time monitoring", "Manual reporting"]
      }
    },
    gosrtAugmentation: {
      CentralBank: {
        enhancement: "Smart Central Banking Platform",
        capabilities: ["Real-time monetary policy monitoring", "Predictive banking supervision", "Automated financial stability assessment"],
        benefits: ["90% faster regulatory response", "Enhanced monetary policy effectiveness", "Improved financial stability"]
      },
      MobileMoney: {
        enhancement: "Intelligent Mobile Money Guardian",
        capabilities: ["Real-time transaction monitoring", "Advanced fraud detection", "Automated regulatory compliance"],
        benefits: ["95% reduction in mobile money fraud", "Enhanced consumer protection", "Faster dispute resolution"]
      },
      DigitalLending: {
        enhancement: "Digital Lending Intelligence Platform",
        capabilities: ["Real-time portfolio monitoring", "Automated compliance checks", "Predictive risk assessment"],
        benefits: ["80% reduction in predatory lending", "Enhanced consumer protection", "Improved market transparency"]
      },
      Cryptocurrency: {
        enhancement: "Cryptocurrency Regulatory Orchestrator",
        capabilities: ["Real-time crypto transaction monitoring", "Automated compliance assessment", "Dynamic regulatory framework"],
        benefits: ["Enhanced crypto market oversight", "Improved investor protection", "Balanced innovation/regulation"]
      },
      CapitalMarkets: {
        enhancement: "Smart Capital Markets Platform",
        capabilities: ["Real-time market monitoring", "Predictive risk assessment", "Automated regulatory reporting"],
        benefits: ["Enhanced market integrity", "Improved investor protection", "Faster regulatory response"]
      }
    },
    keyDisruptions: [
      {
        title: "From Traditional to Digital-First",
        description: "Transforming Kenya's financial regulation from traditional to digital-first approach",
        impact: "90% faster regulatory processes"
      },
      {
        title: "From Manual to AI-Powered",
        description: "Replacing manual compliance with AI-driven automation and intelligence",
        impact: "85% reduction in manual compliance effort"
      },
      {
        title: "From Reactive to Predictive",
        description: "Shifting from reactive supervision to predictive risk management",
        impact: "Early detection of 95% of potential risks"
      },
      {
        title: "From Siloed to Integrated",
        description: "Creating unified oversight across mobile money, digital lending, and traditional banking",
        impact: "Comprehensive digital financial ecosystem"
      }
    ],
    implementationStrategy: {
      phases: [
        {
          name: "Phase 1: Mobile Money Enhancement",
          duration: "2 Months",
          focus: "Mobile money regulatory systems modernization",
          deliverables: ["Real-time monitoring platform", "Advanced fraud detection", "Regulatory integration"]
        },
        {
          name: "Phase 2: Digital Finance Integration",
          duration: "3 Months",
          focus: "Digital lending and crypto regulatory enhancement",
          deliverables: ["Digital lending platform", "Crypto monitoring system", "Unified regulatory framework"]
        },
        {
          name: "Phase 3: Complete Ecosystem Optimization",
          duration: "2 Months",
          focus: "Full financial ecosystem integration and optimization",
          deliverables: ["Integrated regulatory platform", "Advanced analytics", "Complete deployment"]
        }
      ],
      stakeholders: [
        "Central Bank of Kenya",
        "Capital Markets Authority",
        "Communication Authority of Kenya",
        "Sacco Societies Regulatory Authority",
        "Kenya Bankers Association",
        "Mobile Network Operators",
        "Fintech Association of Kenya",
        "Digital Lenders Association"
      ]
    },
    expectedOutcomes: {
      regulatory: [
        "Enhanced regulatory oversight for digital finance",
        "Real-time compliance monitoring across all sectors",
        "Modernized regulatory framework for innovation"
      ],
      institutional: [
        "75-90% reduction in compliance operational costs",
        "Real-time violation prevention and detection",
        "Improved risk management capabilities"
      ],
      national: [
        "Accelerated financial inclusion and innovation",
        "Enhanced financial system stability",
        "Positioned as Africa's fintech leader"
      ]
    }
  },
  "south-africa": {
    title: "GOSRT AI: Comprehensive Financial Regulation for South Africa",
    subtitle: "Advanced Regulatory Technology for South Africa",
    currentSystems: {
      CentralBank: {
        name: "South African Reserve Bank System",
        capabilities: ["Monetary policy implementation", "Banking supervision", "Financial stability monitoring"],
        limitations: ["Traditional regulatory approach", "Limited real-time monitoring", "Manual compliance"]
      },
      FSCA: {
        name: "Financial Sector Conduct Authority",
        capabilities: ["Market conduct supervision", "Consumer protection", "Financial advisor oversight"],
        limitations: ["Limited real-time monitoring", "Manual investigation processes", "Reactive enforcement"]
      },
      PensionFunds: {
        name: "Pension Funds Regulatory System",
        capabilities: ["Fund supervision", "Governance oversight", "Compliance monitoring"],
        limitations: ["Limited oversight capacity", "Manual processes", "Delayed reporting"]
      },
      Insurance: {
        name: "Insurance Regulatory Framework",
        capabilities: ["Prudential supervision", "Market conduct", "Consumer protection"],
        limitations: ["Traditional oversight approach", "Limited real-time monitoring", "Manual compliance"]
      },
      CapitalMarkets: {
        name: "JSE Regulatory System",
        capabilities: ["Market supervision", "Listing compliance", "Surveillance"],
        limitations: ["Limited real-time surveillance", "Manual enforcement", "Reactive oversight"]
      }
    },
    gosrtAugmentation: {
      CentralBank: {
        enhancement: "Intelligent Central Banking Platform",
        capabilities: ["Real-time monetary policy monitoring", "Predictive banking supervision", "Automated financial stability assessment"],
        benefits: ["95% faster regulatory response", "Enhanced monetary policy effectiveness", "Improved financial stability"]
      },
      FSCA: {
        enhancement: "Smart Conduct Regulation Platform",
        capabilities: ["Real-time market conduct monitoring", "Automated consumer protection", "Predictive risk assessment"],
        benefits: ["90% faster market abuse detection", "Enhanced consumer protection", "Improved market integrity"]
      },
      PensionFunds: {
        enhancement: "Pension Funds Intelligence Platform",
        capabilities: ["Real-time portfolio monitoring", "Automated governance checks", "Predictive solvency assessment"],
        benefits: ["Enhanced retirement fund security", "Improved governance oversight", "Better consumer protection"]
      },
      Insurance: {
        enhancement: "Insurance Regulatory Intelligence Platform",
        capabilities: ["Real-time solvency monitoring", "Automated compliance assessment", "Predictive risk modeling"],
        benefits: ["Enhanced policyholder protection", "Improved market stability", "Better regulatory oversight"]
      },
      CapitalMarkets: {
        enhancement: "Smart Capital Markets Platform",
        capabilities: ["Real-time market surveillance", "Automated listing compliance", "Predictive market risk assessment"],
        benefits: ["Enhanced market integrity", "Improved investor protection", "Faster regulatory response"]
      }
    },
    keyDisruptions: [
      {
        title: "From Traditional to Twin Peaks Plus",
        description: "Enhancing South Africa's Twin Peaks model with AI-powered regulatory technology",
        impact: "95% more effective regulatory oversight"
      },
      {
        title: "From Manual to Intelligent",
        description: "Replacing manual compliance processes with AI-driven automation and intelligence",
        impact: "85% reduction in manual compliance effort"
      },
      {
        title: "From Reactive to Predictive",
        description: "Shifting from reactive supervision to proactive risk management",
        impact: "Early detection of 95% of potential risks"
      },
      {
        title: "From Fragmented to Integrated",
        description: "Creating unified oversight across all financial regulatory authorities",
        impact: "Comprehensive financial regulatory ecosystem"
      }
    ],
    implementationStrategy: {
      phases: [
        {
          name: "Phase 1: SARB Enhancement",
          duration: "3 Months",
          focus: "South African Reserve Bank systems modernization",
          deliverables: ["Real-time monitoring platform", "Advanced analytics", "Staff training"]
        },
        {
          name: "Phase 2: FSCA Integration",
          duration: "3 Months",
          focus: "Financial Sector Conduct Authority enhancement",
          deliverables: ["Smart conduct platform", "Consumer protection system", "Market abuse detection"]
        },
        {
          name: "Phase 3: Complete Regulatory Integration",
          duration: "3 Months",
          focus: "Full regulatory ecosystem integration and optimization",
          deliverables: ["Integrated regulatory platform", "Advanced analytics", "Complete deployment"]
        }
      ],
      stakeholders: [
        "South African Reserve Bank",
        "Financial Sector Conduct Authority",
        "National Treasury",
        "Prudential Authority",
        "JSE Limited",
        "South African Insurance Association",
        "Banking Association South Africa",
        "Association for Savings and Investment South Africa"
      ]
    },
    expectedOutcomes: {
      regulatory: [
        "Enhanced Twin Peaks regulatory model",
        "Real-time compliance monitoring across all sectors",
        "World-class regulatory technology infrastructure"
      ],
      institutional: [
        "80-95% reduction in compliance operational costs",
        "Real-time violation prevention and detection",
        "Improved risk management capabilities"
      ],
      national: [
        "Enhanced financial system stability",
        "Improved consumer protection",
        "Positioned as global regulatory technology leader"
      ]
    }
  },
  uae: {
    title: "GOSRT AI: Digital Regulatory Excellence for UAE",
    subtitle: "Smart Regulatory Framework for UAE",
    currentSystems: {
      CentralBank: {
        name: "Central Bank of UAE Regulatory System",
        capabilities: ["Monetary policy implementation", "Banking supervision", "Financial stability monitoring"],
        limitations: ["Traditional regulatory approach", "Limited real-time monitoring", "Manual compliance"]
      },
      DFSA: {
        name: "Dubai Financial Services Authority",
        capabilities: ["International financial center regulation", "Oversight of DIFC firms", "Risk management"],
        limitations: ["Limited real-time monitoring", "Manual compliance processes", "Reactive supervision"]
      },
      ADGM: {
        name: "ADGM Financial Services Regulatory Authority",
        capabilities: ["International financial center regulation", "Firm supervision", "Compliance monitoring"],
        limitations: ["Limited real-time oversight", "Manual investigation processes", "Traditional approach"]
      },
      Insurance: {
        name: "Insurance Authority Regulatory System",
        capabilities: ["Insurance supervision", "Market conduct", "Solvency monitoring"],
        limitations: ["Traditional oversight approach", "Limited real-time monitoring", "Manual compliance"]
      },
      VirtualAssets: {
        name: "Virtual Assets Regulatory Authority",
        capabilities: ["Crypto asset regulation", "Licensing", "Compliance monitoring"],
        limitations: ["Limited real-time monitoring", "Manual compliance processes", "Evolving framework"]
      }
    },
    gosrtAugmentation: {
      CentralBank: {
        enhancement: "Smart Central Banking Platform",
        capabilities: ["Real-time monetary policy monitoring", "Predictive banking supervision", "Automated financial stability assessment"],
        benefits: ["95% faster regulatory response", "Enhanced monetary policy effectiveness", "Improved financial stability"]
      },
      DFSA: {
        enhancement: "Intelligent DFSA Platform",
        capabilities: ["Real-time financial center monitoring", "Automated compliance assessment", "Predictive risk management"],
        benefits: ["Enhanced DIFC competitiveness", "Improved regulatory efficiency", "Better risk management"]
      },
      ADGM: {
        enhancement: "Smart ADGM Regulatory Platform",
        capabilities: ["Real-time firm monitoring", "Automated compliance checks", "Predictive risk assessment"],
        benefits: ["Enhanced ADGM attractiveness", "Improved regulatory efficiency", "Better market oversight"]
      },
      Insurance: {
        enhancement: "Insurance Regulatory Intelligence Platform",
        capabilities: ["Real-time solvency monitoring", "Automated compliance assessment", "Predictive risk modeling"],
        benefits: ["Enhanced policyholder protection", "Improved market stability", "Better regulatory oversight"]
      },
      VirtualAssets: {
        enhancement: "Virtual Assets Regulatory Orchestrator",
        capabilities: ["Real-time crypto transaction monitoring", "Automated compliance assessment", "Dynamic regulatory framework"],
        benefits: ["Enhanced crypto market oversight", "Improved investor protection", "Balanced innovation/regulation"]
      }
    },
    keyDisruptions: [
      {
        title: "From Traditional to Smart Regulation",
        description: "Transforming UAE's regulatory approach with AI-powered smart regulation",
        impact: "95% more effective regulatory oversight"
      },
      {
        title: "From Manual to Autonomous",
        description: "Replacing manual compliance processes with autonomous regulatory systems",
        impact: "90% reduction in manual compliance effort"
      },
      {
        title: "From Reactive to Predictive",
        description: "Shifting from reactive supervision to predictive risk management",
        impact: "Early detection of 95% of potential risks"
      },
      {
        title: "From Fragmented to Unified",
        description: "Creating unified oversight across all UAE financial authorities",
        impact: "Comprehensive smart regulatory ecosystem"
      }
    ],
    implementationStrategy: {
      phases: [
        {
          name: "Phase 1: Central Bank Smartification",
          duration: "2 Months",
          focus: "Central Bank of UAE systems modernization",
          deliverables: ["Smart monitoring platform", "Advanced analytics", "Staff training"]
        },
        {
          name: "Phase 2: Free Zones Enhancement",
          duration: "2 Months",
          focus: "DFSA and ADGM regulatory enhancement",
          deliverables: ["Intelligent regulatory platforms", "Automated compliance", "Market monitoring"]
        },
        {
          name: "Phase 3: Complete Smart Regulatory Ecosystem",
          duration: "1 Month",
          focus: "Full regulatory ecosystem integration and optimization",
          deliverables: ["Unified smart platform", "Advanced analytics", "Complete deployment"]
        }
      ],
      stakeholders: [
        "Central Bank of UAE",
        "Dubai Financial Services Authority",
        "ADGM Financial Services Regulatory Authority",
        "Insurance Authority",
        "Virtual Assets Regulatory Authority",
        "UAE Banks Federation",
        "DIFC Authority",
        "ADGM Authority"
      ]
    },
    expectedOutcomes: {
      regulatory: [
        "World-class smart regulatory framework",
        "Real-time compliance monitoring across all sectors",
        "Enhanced global financial competitiveness"
      ],
      institutional: [
        "85-95% reduction in compliance operational costs",
        "Real-time violation prevention and detection",
        "Improved risk management capabilities"
      ],
      national: [
        "Enhanced position as global financial hub",
        "Improved financial innovation ecosystem",
        "World-leading regulatory technology infrastructure"
      ]
    }
  },
  singapore: {
    title: "GOSRT AI: Regulatory Innovation Hub for Singapore",
    subtitle: "Next-Gen Regulatory Technology for Singapore",
    currentSystems: {
      MAS: {
        name: "Monetary Authority of Singapore System",
        capabilities: ["Monetary policy implementation", "Financial supervision", "Regulatory enforcement"],
        limitations: ["Traditional regulatory approach", "Limited real-time monitoring", "Manual compliance"]
      },
      Banking: {
        name: "Singapore Banking Regulatory Framework",
        capabilities: ["Bank licensing", "Prudential supervision", "Conduct regulation"],
        limitations: ["Limited real-time monitoring", "Manual compliance processes", "Reactive supervision"]
      },
      CapitalMarkets: {
        name: "SGX Regulatory System",
        capabilities: ["Market supervision", "Listing compliance", "Surveillance"],
        limitations: ["Limited real-time surveillance", "Manual enforcement", "Traditional oversight"]
      },
      Insurance: {
        name: "Insurance Regulatory Framework",
        capabilities: ["Insurance supervision", "Market conduct", "Solvency monitoring"],
        limitations: ["Traditional oversight approach", "Limited real-time monitoring", "Manual compliance"]
      },
      WealthManagement: {
        name: "Wealth Management Regulatory System",
        capabilities: ["Fund supervision", "Advisor oversight", "Compliance monitoring"],
        limitations: ["Limited oversight capacity", "Manual processes", "Delayed reporting"]
      }
    },
    gosrtAugmentation: {
      MAS: {
        enhancement: "Intelligent MAS Platform",
        capabilities: ["Real-time monetary policy monitoring", "Predictive financial supervision", "Automated regulatory enforcement"],
        benefits: ["95% faster regulatory response", "Enhanced monetary policy effectiveness", "Improved financial stability"]
      },
      Banking: {
        enhancement: "Smart Banking Regulation Platform",
        capabilities: ["Real-time banking supervision", "Automated compliance assessment", "Predictive risk management"],
        benefits: ["Enhanced banking sector stability", "Improved regulatory efficiency", "Better risk management"]
      },
      CapitalMarkets: {
        enhancement: "Smart Capital Markets Platform",
        capabilities: ["Real-time market surveillance", "Automated listing compliance", "Predictive market risk assessment"],
        benefits: ["Enhanced market integrity", "Improved investor protection", "Faster regulatory response"]
      },
      Insurance: {
        enhancement: "Insurance Regulatory Intelligence Platform",
        capabilities: ["Real-time solvency monitoring", "Automated compliance assessment", "Predictive risk modeling"],
        benefits: ["Enhanced policyholder protection", "Improved market stability", "Better regulatory oversight"]
      },
      WealthManagement: {
        enhancement: "Wealth Management Intelligence Platform",
        capabilities: ["Real-time portfolio monitoring", "Automated advisor oversight", "Predictive compliance assessment"],
        benefits: ["Enhanced investor protection", "Improved market integrity", "Better regulatory coverage"]
      }
    },
    keyDisruptions: [
      {
        title: "From Traditional to Smart Nation Regulation",
        description: "Transforming Singapore's regulatory approach with Smart Nation technology",
        impact: "95% more effective regulatory oversight"
      },
      {
        title: "From Manual to Autonomous",
        description: "Replacing manual compliance processes with autonomous regulatory systems",
        impact: "90% reduction in manual compliance effort"
      },
      {
        title: "From Reactive to Predictive",
        description: "Shifting from reactive supervision to predictive risk management",
        impact: "Early detection of 95% of potential risks"
      },
      {
        title: "From Domestic to Global",
        description: "Creating globally integrated regulatory framework for international finance",
        impact: "World-leading regulatory hub"
      }
    ],
    implementationStrategy: {
      phases: [
        {
          name: "Phase 1: MAS Smartification",
          duration: "2 Months",
          focus: "Monetary Authority of Singapore systems modernization",
          deliverables: ["Smart monitoring platform", "Advanced analytics", "Staff training"]
        },
        {
          name: "Phase 2: Financial Sector Enhancement",
          duration: "3 Months",
          focus: "Banking, capital markets, and insurance regulatory enhancement",
          deliverables: ["Smart regulatory platforms", "Automated compliance", "Market monitoring"]
        },
        {
          name: "Phase 3: Global Integration",
          duration: "1 Month",
          focus: "Complete regulatory ecosystem integration and global positioning",
          deliverables: ["Integrated smart platform", "Advanced analytics", "Global deployment"]
        }
      ],
      stakeholders: [
        "Monetary Authority of Singapore",
        "Singapore Exchange",
        "Singapore Bankers Association",
        "Life Insurance Association",
        "General Insurance Association",
        "Investment Management Association",
        "FinTech Association Singapore",
        "Singapore Fintech Consortium"
      ]
    },
    expectedOutcomes: {
      regulatory: [
        "World-leading Smart Nation regulatory framework",
        "Real-time compliance monitoring across all sectors",
        "Global regulatory technology leadership"
      ],
      institutional: [
        "85-95% reduction in compliance operational costs",
        "Real-time violation prevention and detection",
        "Improved risk management capabilities"
      ],
      national: [
        "Enhanced position as global financial hub",
        "Accelerated financial innovation ecosystem",
        "World-leading regulatory technology infrastructure"
      ]
    }
  },
  uk: {
    title: "GOSRT AI: Post-Brexit Regulatory Innovation for UK",
    subtitle: "Modernizing UK's Financial Regulatory Landscape",
    currentSystems: {
      BankOfEngland: {
        name: "Bank of England Regulatory System",
        capabilities: ["Monetary policy implementation", "Prudential regulation", "Financial stability monitoring"],
        limitations: ["Traditional regulatory approach", "Limited real-time monitoring", "Manual compliance"]
      },
      FCA: {
        name: "Financial Conduct Authority System",
        capabilities: ["Conduct regulation", "Consumer protection", "Market supervision"],
        limitations: ["Limited real-time monitoring", "Manual investigation processes", "Reactive enforcement"]
      },
      PRA: {
        name: "Prudential Regulation Authority System",
        capabilities: ["Prudential supervision", "Risk management", "Regulatory reporting"],
        limitations: ["Traditional oversight approach", "Limited real-time monitoring", "Manual compliance"]
      },
      PensionRegulator: {
        name: "Pensions Regulator System",
        capabilities: ["Pension supervision", "Governance oversight", "Compliance monitoring"],
        limitations: ["Limited oversight capacity", "Manual processes", "Delayed reporting"]
      },
      FRC: {
        name: "Financial Reporting Council System",
        capabilities: ["Corporate governance oversight", "Audit regulation", "Standards setting"],
        limitations: ["Traditional oversight approach", "Limited real-time monitoring", "Manual compliance"]
      }
    },
    gosrtAugmentation: {
      BankOfEngland: {
        enhancement: "Intelligent Bank of England Platform",
        capabilities: ["Real-time monetary policy monitoring", "Predictive prudential regulation", "Automated financial stability assessment"],
        benefits: ["95% faster regulatory response", "Enhanced monetary policy effectiveness", "Improved financial stability"]
      },
      FCA: {
        enhancement: "Smart FCA Platform",
        capabilities: ["Real-time conduct monitoring", "Automated consumer protection", "Predictive market supervision"],
        benefits: ["90% faster market abuse detection", "Enhanced consumer protection", "Improved market integrity"]
      },
      PRA: {
        enhancement: "Intelligent PRA Platform",
        capabilities: ["Real-time prudential monitoring", "Automated risk assessment", "Predictive supervision"],
        benefits: ["Enhanced banking sector stability", "Improved regulatory efficiency", "Better risk management"]
      },
      PensionRegulator: {
        enhancement: "Pension Regulatory Intelligence Platform",
        capabilities: ["Real-time pension monitoring", "Automated governance checks", "Predictive solvency assessment"],
        benefits: ["Enhanced retirement fund security", "Improved governance oversight", "Better consumer protection"]
      },
      FRC: {
        enhancement: "Smart FRC Platform",
        capabilities: ["Real-time governance monitoring", "Automated compliance assessment", "Predictive risk modeling"],
        benefits: ["Enhanced corporate governance", "Improved audit quality", "Better regulatory oversight"]
      }
    },
    keyDisruptions: [
      {
        title: "From EU-Aligned to UK-Optimized",
        description: "Creating UK-specific regulatory framework optimized for post-Brexit realities",
        impact: "95% more effective regulatory oversight"
      },
      {
        title: "From Manual to Intelligent",
        description: "Replacing manual compliance processes with AI-driven automation and intelligence",
        impact: "85% reduction in manual compliance effort"
      },
      {
        title: "From Reactive to Predictive",
        description: "Shifting from reactive supervision to proactive risk management",
        impact: "Early detection of 95% of potential risks"
      },
      {
        title: "From Fragmented to Unified",
        description: "Creating unified oversight across all UK financial regulatory authorities",
        impact: "Comprehensive UK financial regulatory ecosystem"
      }
    ],
    implementationStrategy: {
      phases: [
        {
          name: "Phase 1: Bank of England Enhancement",
          duration: "3 Months",
          focus: "Bank of England systems modernization",
          deliverables: ["Smart monitoring platform", "Advanced analytics", "Staff training"]
        },
        {
          name: "Phase 2: Twin Peaks Enhancement",
          duration: "4 Months",
          focus: "FCA and PRA regulatory enhancement",
          deliverables: ["Smart regulatory platforms", "Automated compliance", "Market monitoring"]
        },
        {
          name: "Phase 3: Complete UK Regulatory Integration",
          duration: "3 Months",
          focus: "Full regulatory ecosystem integration and optimization",
          deliverables: ["Integrated regulatory platform", "Advanced analytics", "Complete deployment"]
        }
      ],
      stakeholders: [
        "Bank of England",
        "Financial Conduct Authority",
        "Prudential Regulation Authority",
        "Pensions Regulator",
        "Financial Reporting Council",
        "UK Finance",
        "Association of British Insurers",
        "Investment Association"
      ]
    },
    expectedOutcomes: {
      regulatory: [
        "World-class post-Brexit regulatory framework",
        "Real-time compliance monitoring across all sectors",
        "Enhanced global financial competitiveness"
      ],
      institutional: [
        "75-90% reduction in compliance operational costs",
        "Real-time violation prevention and detection",
        "Improved risk management capabilities"
      ],
      national: [
        "Enhanced global financial position",
        "Improved financial innovation ecosystem",
        "World-leading regulatory technology infrastructure"
      ]
    }
  },
  brazil: {
    title: "GOSRT AI: Financial Regulatory Modernization for Brazil",
    subtitle: "Transforming Brazil's Financial Regulation",
    currentSystems: {
      BCB: {
        name: "Central Bank of Brazil System",
        capabilities: ["Monetary policy implementation", "Banking supervision", "Financial stability monitoring"],
        limitations: ["Traditional regulatory approach", "Limited real-time monitoring", "Manual compliance"]
      },
      CVM: {
        name: "Securities and Exchange Commission System",
        capabilities: ["Capital markets regulation", "Corporate oversight", "Investor protection"],
        limitations: ["Limited real-time monitoring", "Manual investigation processes", "Reactive enforcement"]
      },
      Susep: {
        name: "Superintendence of Private Insurance System",
        capabilities: ["Insurance supervision", "Market conduct", "Solvency monitoring"],
        limitations: ["Traditional oversight approach", "Limited real-time monitoring", "Manual compliance"]
      },
      Coaf: {
        name: "Financial Activities Control Council System",
        capabilities: ["AML oversight", "Financial intelligence", "Suspicious activity reporting"],
        limitations: ["Limited real-time monitoring", "Manual compliance processes", "Delayed detection"]
      },
      PensionFunds: {
        name: "Pension Funds Regulatory System",
        capabilities: ["Fund supervision", "Governance oversight", "Compliance monitoring"],
        limitations: ["Limited oversight capacity", "Manual processes", "Delayed reporting"]
      }
    },
    gosrtAugmentation: {
      BCB: {
        enhancement: "Intelligent BCB Platform",
        capabilities: ["Real-time monetary policy monitoring", "Predictive banking supervision", "Automated financial stability assessment"],
        benefits: ["95% faster regulatory response", "Enhanced monetary policy effectiveness", "Improved financial stability"]
      },
      CVM: {
        enhancement: "Smart CVM Platform",
        capabilities: ["Real-time capital markets monitoring", "Automated corporate oversight", "Predictive investor protection"],
        benefits: ["Enhanced market integrity", "Improved investor protection", "Faster regulatory response"]
      },
      Susep: {
        enhancement: "Insurance Regulatory Intelligence Platform",
        capabilities: ["Real-time solvency monitoring", "Automated compliance assessment", "Predictive risk modeling"],
        benefits: ["Enhanced policyholder protection", "Improved market stability", "Better regulatory oversight"]
      },
      Coaf: {
        enhancement: "Advanced AML Intelligence System",
        capabilities: ["Real-time transaction monitoring", "Predictive risk scoring", "Automated suspicious activity detection"],
        benefits: ["95% faster fraud detection", "Reduced false positives", "Enhanced regulatory compliance"]
      },
      PensionFunds: {
        enhancement: "Pension Funds Intelligence Platform",
        capabilities: ["Real-time portfolio monitoring", "Automated governance checks", "Predictive solvency assessment"],
        benefits: ["Enhanced retirement fund security", "Improved governance oversight", "Better consumer protection"]
      }
    },
    keyDisruptions: [
      {
        title: "From Traditional to Digital-First",
        description: "Transforming Brazil's financial regulation from traditional to digital-first approach",
        impact: "90% faster regulatory processes"
      },
      {
        title: "From Manual to Intelligent",
        description: "Replacing manual compliance processes with AI-driven automation and intelligence",
        impact: "80% reduction in manual compliance effort"
      },
      {
        title: "From Reactive to Predictive",
        description: "Shifting from reactive supervision to predictive risk management",
        impact: "Early detection of 90% of potential risks"
      },
      {
        title: "From Fragmented to Unified",
        description: "Creating unified oversight across all Brazilian financial regulatory authorities",
        impact: "Comprehensive financial regulatory ecosystem"
      }
    ],
    implementationStrategy: {
      phases: [
        {
          name: "Phase 1: BCB Modernization",
          duration: "3 Months",
          focus: "Central Bank of Brazil systems modernization",
          deliverables: ["Smart monitoring platform", "Advanced analytics", "Staff training"]
        },
        {
          name: "Phase 2: Securities and Insurance Enhancement",
          duration: "3 Months",
          focus: "CVM and Susep regulatory enhancement",
          deliverables: ["Smart regulatory platforms", "Automated compliance", "Market monitoring"]
        },
        {
          name: "Phase 3: Complete Ecosystem Integration",
          duration: "2 Months",
          focus: "Full regulatory ecosystem integration and optimization",
          deliverables: ["Integrated regulatory platform", "Advanced analytics", "Complete deployment"]
        }
      ],
      stakeholders: [
        "Central Bank of Brazil",
        "Securities and Exchange Commission",
        "Superintendence of Private Insurance",
        "Financial Activities Control Council",
        "National Pension Council",
        "Brazilian Federation of Banks",
        "Brazilian Insurance Association",
        "Capital Markets Investors Association"
      ]
    },
    expectedOutcomes: {
      regulatory: [
        "Modernized regulatory framework for Latin America's largest economy",
        "Real-time compliance monitoring across all sectors",
        "Enhanced regional financial leadership"
      ],
      institutional: [
        "70-85% reduction in compliance operational costs",
        "Real-time violation prevention and detection",
        "Improved risk management capabilities"
      ],
      national: [
        "Enhanced financial system stability",
        "Accelerated economic growth",
        "Positioned as regional financial technology leader"
      ]
    }
  }
}

export default function CountryPitchPage({ isArchitect = true }: CountryPitchPageProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const countryParam = searchParams.get('country')
  
  // Get country from URL parameter or path
  const country = countryParam || 'nigeria'
  
  // Get country-specific data
  const pitchData = countryPitchData[country] || countryPitchData.nigeria

  // Ensure the data structure is valid
  if (!pitchData.implementationStrategy) {
    pitchData.implementationStrategy = { phases: [], stakeholders: [] }
  }
  if (!pitchData.implementationStrategy.stakeholders) {
    pitchData.implementationStrategy.stakeholders = []
  }
  if (!pitchData.implementationStrategy.phases) {
    pitchData.implementationStrategy.phases = []
  }
  if (!pitchData.keyDisruptions) {
    pitchData.keyDisruptions = []
  }
  if (!pitchData.expectedOutcomes) {
    pitchData.expectedOutcomes = { regulatory: [], institutional: [], national: [] }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => router.back()}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              
              <div>
                <h1 className="text-2xl font-bold capitalize">{country.replace('-', ' ')} Regulatory Pitch</h1>
                <p className="text-sm text-muted-foreground">GOSRT AI Presentation for System Architects</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant={isArchitect ? "default" : "secondary"}>
                {isArchitect ? "Architect Access" : "Limited Access"}
              </Badge>
              
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
              
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  {country.replace('-', ' ').toUpperCase()} Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Regulatory Domains</span>
                  <Badge variant="outline">{Object.keys(pitchData.currentSystems || {}).length}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Current Systems</span>
                  <Badge variant="outline">{Object.keys(pitchData.currentSystems || {}).length}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">GOSRT Enhancements</span>
                  <Badge variant="outline">{Object.keys(pitchData.gosrtAugmentation || {}).length}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Implementation</span>
                  <Badge variant="outline">{pitchData.implementationStrategy?.phases?.length || 0} Phases</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Key Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {pitchData.expectedOutcomes?.institutional?.[0]?.match(/\d+-?\d+/)?.[0] || '70-90'}%
                  </div>
                  <div className="text-xs text-muted-foreground">Cost Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">Real-time</div>
                  <div className="text-xs text-muted-foreground">Monitoring</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">AI-Powered</div>
                  <div className="text-xs text-muted-foreground">Intelligence</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Stakeholders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {(() => {
                    // Extra safety wrapper
                    const stakeholders = pitchData?.implementationStrategy?.stakeholders;
                    if (!stakeholders || !Array.isArray(stakeholders) || stakeholders.length === 0) {
                      return (
                        <div className="text-xs text-muted-foreground text-center">
                          No stakeholders data available
                        </div>
                      );
                    }
                    
                    return stakeholders.slice(0, 5).map((stakeholder: string, idx: number) => (
                      <div key={idx} className="text-sm p-2 bg-muted rounded">
                        {stakeholder}
                      </div>
                    ));
                  })()}
                  
                  {(() => {
                    const stakeholders = pitchData?.implementationStrategy?.stakeholders;
                    if (!stakeholders || !Array.isArray(stakeholders) || stakeholders.length <= 5) {
                      return null;
                    }
                    
                    return (
                      <div className="text-xs text-muted-foreground text-center">
                        +{stakeholders.length - 5} more
                      </div>
                    );
                  })()}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Presentation Area */}
          <div className="col-span-9">
            <Tabs defaultValue="presentation" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="presentation" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Presentation
                </TabsTrigger>
                <TabsTrigger value="summary" className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Summary
                </TabsTrigger>
                <TabsTrigger value="details" className="flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Details
                </TabsTrigger>
              </TabsList>

              <TabsContent value="presentation">
                <NigeriaPitchPresentation pitchData={pitchData} isArchitect={isArchitect} />
              </TabsContent>

              <TabsContent value="summary">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Executive Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-6">
                        GOSRT AI presents a transformative approach to regulatory compliance in {country.replace('-', ' ')}, 
                        not by replacing existing systems, but by augmenting them with intelligent automation 
                        and real-time monitoring capabilities.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold mb-3">Current Systems</h4>
                          <div className="space-y-2">
                            {pitchData?.currentSystems && Object.entries(pitchData.currentSystems).map(([key, system]: [string, any]) => (
                              <div key={key} className="p-3 border rounded-lg">
                                <div className="font-medium text-sm">{system.name}</div>
                                <div className="text-xs text-muted-foreground">{key}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-3">GOSRT Enhancements</h4>
                          <div className="space-y-2">
                            {pitchData?.gosrtAugmentation && Object.entries(pitchData.gosrtAugmentation).map(([key, enhancement]: [string, any]) => (
                              <div key={key} className="p-3 border rounded-lg bg-blue-50">
                                <div className="font-medium text-sm">{enhancement.enhancement}</div>
                                <div className="text-xs text-muted-foreground">{key}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Key Disruptions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        {pitchData?.keyDisruptions && Array.isArray(pitchData.keyDisruptions) && pitchData.keyDisruptions.map((disruption: any, idx: number) => (
                          <div key={idx} className="p-4 border-l-4 border-l-primary bg-primary/5 rounded">
                            <h4 className="font-semibold text-sm">{disruption.title}</h4>
                            <p className="text-xs text-muted-foreground mt-1">{disruption.description}</p>
                            <div className="text-xs font-medium text-primary mt-2">{disruption.impact}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Implementation Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {pitchData?.implementationStrategy?.phases && Array.isArray(pitchData.implementationStrategy.phases) && pitchData.implementationStrategy.phases.map((phase: any, idx: number) => (
                          <div key={idx} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{phase.name}</h4>
                              <Badge variant="outline">{phase.duration}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{phase.focus}</p>
                            <div>
                              <h5 className="font-medium text-sm mb-2">Deliverables:</h5>
                              <ul className="text-sm text-muted-foreground space-y-1">
                                {phase.deliverables.map((del: string, didx: number) => (
                                  <li key={didx} className="flex items-center gap-2">
                                    <CheckCircle className="w-3 h-3 text-green-500" />
                                    {del}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Expected Outcomes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <h4 className="font-semibold mb-3 text-blue-700">Regulatory Impact</h4>
                          <ul className="space-y-2">
                            {pitchData?.expectedOutcomes?.regulatory && Array.isArray(pitchData.expectedOutcomes.regulatory) && pitchData.expectedOutcomes.regulatory.map((outcome: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <Shield className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                {outcome}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-3 text-green-700">Institutional Benefits</h4>
                          <ul className="space-y-2">
                            {pitchData?.expectedOutcomes?.institutional && Array.isArray(pitchData.expectedOutcomes.institutional) && pitchData.expectedOutcomes.institutional.map((outcome: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                {outcome}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-3 text-purple-700">National Impact</h4>
                          <ul className="space-y-2">
                            {pitchData?.expectedOutcomes?.national && Array.isArray(pitchData.expectedOutcomes.national) && pitchData.expectedOutcomes.national.map((outcome: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <Globe className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                {outcome}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="details">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Technical Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Core Technologies</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 border rounded-lg">
                              <h5 className="font-medium text-sm">DSL Rule Engine</h5>
                              <p className="text-xs text-muted-foreground">Domain-specific language for regulatory rules</p>
                            </div>
                            <div className="p-3 border rounded-lg">
                              <h5 className="font-medium text-sm">AI/ML Analytics</h5>
                              <p className="text-xs text-muted-foreground">Predictive compliance and risk assessment</p>
                            </div>
                            <div className="p-3 border rounded-lg">
                              <h5 className="font-medium text-sm">Real-time Processing</h5>
                              <p className="text-xs text-muted-foreground">Instant compliance monitoring and reporting</p>
                            </div>
                            <div className="p-3 border rounded-lg">
                              <h5 className="font-medium text-sm">Integration Layer</h5>
                              <p className="text-xs text-muted-foreground">Seamless integration with existing systems</p>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Implementation Approach</h4>
                          <p className="text-sm text-muted-foreground">
                            GOSRT AI uses a phased implementation approach that ensures minimal disruption 
                            to existing operations while delivering immediate value through enhanced 
                            compliance monitoring and automated reporting capabilities.
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Security & Compliance</h4>
                          <p className="text-sm text-muted-foreground">
                            Built with security-first architecture, GOSRT AI ensures data privacy, 
                            regulatory compliance, and auditability across all operations while 
                            maintaining the highest standards of information security.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}