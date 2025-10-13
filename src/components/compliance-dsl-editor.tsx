"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { 
  Code, 
  Play, 
  Save, 
  FileText, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Copy,
  Download,
  Upload,
  Settings,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Globe,
  Database,
  Clock,
  Users,
  Shield,
  TrendingUp,
  ChevronDown,
  ChevronRight,
  MapPin,
  Folder,
  Tag,
  List,
  ExternalLink
} from "lucide-react"

interface DSLRule {
  id: string
  name: string
  description?: string
  code: string
  language: string
  version: string
  status: "DRAFT" | "ACTIVE" | "DEPRECATED"
  compiledAt?: string
  knowledgeObjectId: string
  knowledgeObject: {
    id: string
    name: string
    jurisdiction: string
    category: string
    type: string
    source: string
    version: string
    status: string
    createdAt: string
    updatedAt: string
  }
  ruleVersions: Array<{
    id: string
    version: string
    code: string
    status: string
    isActive: boolean
  }>
  decisionBundles: Array<{
    id: string
    name: string
    status: string
    confidence: number
    createdAt: string
  }>
  certifications: Array<{
    id: string
    level: string
    status: string
    createdAt: string
  }>
  createdAt: string
  updatedAt: string
}

interface FilterOptions {
  jurisdictions: string[]
  domains: string[]
}

export function ComplianceDSLEditor() {
  const router = useRouter()
  const [selectedRule, setSelectedRule] = useState<DSLRule | null>(null)
  const [dslContent, setDslContent] = useState("")
  const [isCompiling, setIsCompiling] = useState(false)
  const [compileResult, setCompileResult] = useState<null | { success: boolean; message: string; errors?: string[] }>(null)
  const [dslRules, setDslRules] = useState<DSLRule[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<FilterOptions>({ jurisdictions: [], domains: [] })
  const [metadata, setMetadata] = useState<{totalRules: number, totalJurisdictions: number, totalDomains: number, totalRegulators: number} | null>(null)
  
  // Filter states
  const [selectedJurisdiction, setSelectedJurisdiction] = useState("all")
  const [selectedDomain, setSelectedDomain] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  
  // View state
  const [viewMode, setViewMode] = useState<"hierarchy" | "list">("hierarchy")
  const [expandedJurisdictions, setExpandedJurisdictions] = useState<Set<string>>(new Set())
  const [expandedDomains, setExpandedDomains] = useState<Set<string>>(new Set())
  
  // New rule dialog
  const [isNewRuleDialogOpen, setIsNewRuleDialogOpen] = useState(false)
  const [newRule, setNewRule] = useState({
    name: "",
    description: "",
    code: "",
    knowledgeObjectId: ""
  })

  useEffect(() => {
    fetchDSLRules()
  }, [selectedJurisdiction, selectedDomain, selectedStatus, searchTerm])

  const fetchDSLRules = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (selectedJurisdiction !== "all") params.append("jurisdiction", selectedJurisdiction)
      if (selectedDomain !== "all") params.append("domain", selectedDomain)
      if (selectedStatus !== "all") params.append("status", selectedStatus)
      if (searchTerm) params.append("search", searchTerm)

      const response = await fetch(`/api/dsl-rules?${params}`)
      const result = await response.json()
      
      if (result.success) {
        setDslRules(result.data.rules)
        setFilters(result.data.filters)
        setMetadata(result.data.metadata)
      }
    } catch (error) {
      console.error("Error fetching DSL rules:", error)
    } finally {
      setLoading(false)
    }
  }

  const toggleJurisdiction = (jurisdiction: string) => {
    const newExpanded = new Set(expandedJurisdictions)
    if (newExpanded.has(jurisdiction)) {
      newExpanded.delete(jurisdiction)
    } else {
      newExpanded.add(jurisdiction)
    }
    setExpandedJurisdictions(newExpanded)
  }

  const toggleDomain = (domain: string) => {
    const newExpanded = new Set(expandedDomains)
    if (newExpanded.has(domain)) {
      newExpanded.delete(domain)
    } else {
      newExpanded.add(domain)
    }
    setExpandedDomains(newExpanded)
  }

  // Group rules by jurisdiction and domain
  const groupRulesByJurisdictionAndDomain = (rules: DSLRule[]) => {
    const grouped: { [jurisdiction: string]: { [domain: string]: DSLRule[] } } = {}
    
    rules.forEach(rule => {
      const jurisdiction = rule.knowledgeObject.jurisdiction
      const domain = rule.knowledgeObject.category
      
      if (!grouped[jurisdiction]) {
        grouped[jurisdiction] = {}
      }
      
      if (!grouped[jurisdiction][domain]) {
        grouped[jurisdiction][domain] = []
      }
      
      grouped[jurisdiction][domain].push(rule)
    })
    
    return grouped
  }

  const handleRuleSelect = (rule: DSLRule) => {
    setSelectedRule(rule)
    setDslContent(rule.code)
  }

  const handleCompile = async () => {
    if (!selectedRule) return
    
    setIsCompiling(true)
    try {
      // Simulate compilation - in real implementation, this would call a compilation API
      setTimeout(() => {
        const success = Math.random() > 0.2 // 80% success rate
        setCompileResult({
          success,
          message: success ? "Rule compiled successfully" : "Compilation failed",
          errors: success ? undefined : ["Syntax error at line 5", "Invalid metadata format"]
        })
        setIsCompiling(false)
      }, 2000)
    } catch (error) {
      setCompileResult({
        success: false,
        message: "Compilation failed",
        errors: ["Network error"]
      })
      setIsCompiling(false)
    }
  }

  const handleSave = async () => {
    if (!selectedRule) return

    try {
      const response = await fetch(`/api/dsl-rules/${selectedRule.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: selectedRule.name,
          description: selectedRule.description,
          code: dslContent,
          status: selectedRule.status
        }),
      })

      const result = await response.json()
      if (result.success) {
        setSelectedRule(result.data)
        fetchDSLRules() // Refresh the list
      }
    } catch (error) {
      console.error("Error saving rule:", error)
    }
  }

  const handleCreateRule = async () => {
    try {
      const response = await fetch('/api/dsl-rules', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newRule),
      })

      const result = await response.json()
      if (result.success) {
        setIsNewRuleDialogOpen(false)
        setNewRule({ name: "", description: "", code: "", knowledgeObjectId: "" })
        fetchDSLRules()
      }
    } catch (error) {
      console.error("Error creating rule:", error)
    }
  }

  const handleDeleteRule = async (ruleId: string) => {
    if (!confirm("Are you sure you want to delete this rule?")) return

    try {
      const response = await fetch(`/api/dsl-rules/${ruleId}`, {
        method: 'DELETE',
      })

      const result = await response.json()
      if (result.success) {
        if (selectedRule?.id === ruleId) {
          setSelectedRule(null)
          setDslContent("")
        }
        fetchDSLRules()
      }
    } catch (error) {
      console.error("Error deleting rule:", error)
    }
  }

  const handleViewBundle = (bundleId: string) => {
    // Navigate to decision bundles viewer and select the specific bundle
    router.push('/?activeTab=bundles&bundleId=' + bundleId)
  }

  const filteredRules = dslRules.filter(rule => {
    const matchesJurisdiction = selectedJurisdiction === "all" || 
      rule.knowledgeObject.jurisdiction.toLowerCase().includes(selectedJurisdiction.toLowerCase())
    const matchesDomain = selectedDomain === "all" || 
      rule.knowledgeObject.category.toLowerCase().includes(selectedDomain.toLowerCase())
    const matchesStatus = selectedStatus === "all" || rule.status === selectedStatus
    const matchesSearch = searchTerm === "" || 
      rule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rule.knowledgeObject.name.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesJurisdiction && matchesDomain && matchesStatus && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE": return "default"
      case "DRAFT": return "secondary"
      case "DEPRECATED": return "destructive"
      default: return "outline"
    }
  }

  const getDomainIcon = (domain: string) => {
    switch (domain.toLowerCase()) {
      case "aml": return <Shield className="w-4 h-4" />
      case "banking": return <Database className="w-4 h-4" />
      case "privacy": return <Globe className="w-4 h-4" />
      case "crypto": return <TrendingUp className="w-4 h-4" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  const getDomainColor = (domain: string) => {
    switch (domain.toLowerCase()) {
      case "aml": return "bg-red-100 text-red-800 border-red-200"
      case "banking": return "bg-blue-100 text-blue-800 border-blue-200"
      case "privacy": return "bg-green-100 text-green-800 border-green-200"
      case "crypto": return "bg-purple-100 text-purple-800 border-purple-200"
      case "securities": return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "gdpr": return "bg-indigo-100 text-indigo-800 border-indigo-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  // Render hierarchical view
  const renderHierarchicalView = () => {
    const groupedRules = groupRulesByJurisdictionAndDomain(filteredRules)
    
    return (
      <div className="space-y-4">
        {Object.entries(groupedRules).map(([jurisdiction, domains]) => (
          <Collapsible key={jurisdiction} open={expandedJurisdictions.has(jurisdiction)} onOpenChange={() => toggleJurisdiction(jurisdiction)}>
            <CollapsibleTrigger asChild>
              <Card className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {expandedJurisdictions.has(jurisdiction) ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span className="font-semibold">{jurisdiction}</span>
                      <Badge variant="outline" className="text-xs">
                        {Object.values(domains).flat().length} rules
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </CollapsibleTrigger>
            
            <CollapsibleContent className="space-y-3 ml-4">
              {Object.entries(domains).map(([domain, rules]) => (
                <Collapsible key={`${jurisdiction}-${domain}`} open={expandedDomains.has(`${jurisdiction}-${domain}`)} onOpenChange={() => toggleDomain(`${jurisdiction}-${domain}`)}>
                  <CollapsibleTrigger asChild>
                    <Card className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardHeader className="py-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {expandedDomains.has(`${jurisdiction}-${domain}`) ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                            <Folder className="w-4 h-4 text-green-600" />
                            <span className="font-medium">{domain}</span>
                            <Badge variant="outline" className="text-xs">
                              {rules.length} rules
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent className="space-y-2 ml-4">
                    {rules.map((rule) => (
                      <Card 
                        key={rule.id} 
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          selectedRule?.id === rule.id ? "ring-2 ring-primary" : ""
                        }`}
                        onClick={() => handleRuleSelect(rule)}
                      >
                        <CardContent className="p-3">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {getDomainIcon(domain)}
                              <span className="font-medium text-sm">{rule.name}</span>
                              <Badge 
                                variant={getStatusColor(rule.status)}
                                className="text-xs"
                              >
                                {rule.status}
                              </Badge>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleDeleteRule(rule.id)
                              }}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                          
                          <p className="text-xs text-muted-foreground mb-2">
                            {rule.description || "No description available"}
                          </p>
                          
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {new Date(rule.updatedAt).toLocaleDateString()}
                            </div>
                            {rule.decisionBundles.length > 0 && (
                              <div className="flex items-center gap-1">
                                <Tag className="w-3 h-3" />
                                {rule.decisionBundles.length} bundles
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    )
  }

  // Render list view (original view)
  const renderListView = () => {
    return (
      <div className="space-y-2">
        {filteredRules.map((rule) => (
          <div
            key={rule.id}
            className={`p-3 rounded-lg border cursor-pointer transition-colors ${
              selectedRule?.id === rule.id
                ? "bg-primary/10 border-primary"
                : "hover:bg-muted/50"
            }`}
            onClick={() => handleRuleSelect(rule)}
          >
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-medium text-sm flex items-center gap-1">
                {getDomainIcon(rule.knowledgeObject.category)}
                {rule.name}
              </h4>
              <div className="flex items-center gap-1">
                <Badge
                  variant={getStatusColor(rule.status)}
                  className="text-xs"
                >
                  {rule.status}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDeleteRule(rule.id)
                  }}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Globe className="w-3 h-3" />
              {rule.knowledgeObject.jurisdiction} • {rule.knowledgeObject.category}
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <Clock className="w-3 h-3" />
              {new Date(rule.updatedAt).toLocaleDateString()}
            </p>
            {rule.decisionBundles.length > 0 && (
              <p className="text-xs text-muted-foreground mt-1">
                {rule.decisionBundles.length} decision bundles
              </p>
            )}
          </div>
        ))}
        {filteredRules.length === 0 && (
          <div className="text-center py-8">
            <AlertCircle className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">No rules found matching your criteria</p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Compliance-DSL Editor</h2>
            <p className="text-muted-foreground">Browse, edit, and manage regulatory rules by jurisdiction and domain</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Code className="w-3 h-3 mr-1" />
              DSL Runtime v2.1
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Database className="w-3 h-3 mr-1" />
              {dslRules.length} Rules
            </Badge>
          </div>
        </div>
        <Separator />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Rules List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Rules Browser</CardTitle>
              <Dialog open={isNewRuleDialogOpen} onOpenChange={setIsNewRuleDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-1" />
                    New
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New DSL Rule</DialogTitle>
                    <DialogDescription>
                      Create a new DSL rule from scratch or based on existing knowledge objects.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Rule Name</Label>
                      <Input
                        id="name"
                        value={newRule.name}
                        onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                        placeholder="e.g., AML_TRAVEL_RULE_EU_v4"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={newRule.description}
                        onChange={(e) => setNewRule({ ...newRule, description: e.target.value })}
                        placeholder="Rule description..."
                      />
                    </div>
                    <div>
                      <Label htmlFor="code">DSL Code</Label>
                      <Textarea
                        id="code"
                        value={newRule.code}
                        onChange={(e) => setNewRule({ ...newRule, code: e.target.value })}
                        placeholder="Write your DSL rule here..."
                        className="min-h-[200px] font-mono text-sm"
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsNewRuleDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateRule} disabled={!newRule.name || !newRule.code}>
                        Create Rule
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <CardDescription>Browse rules by jurisdiction and domain</CardDescription>
          </CardHeader>
          <CardContent>
            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 mb-4">
              <Button
                variant={viewMode === "hierarchy" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("hierarchy")}
                className="flex-1"
              >
                <Folder className="w-4 h-4 mr-1" />
                Tree View
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="flex-1"
              >
                <List className="w-4 h-4 mr-1" />
                List View
              </Button>
            </div>

            {/* Enhanced Filters */}
            <div className="space-y-3 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search rules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                <Select value={selectedJurisdiction} onValueChange={setSelectedJurisdiction}>
                  <SelectTrigger className="h-8">
                    <SelectValue placeholder="Filter by Jurisdiction" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Jurisdictions</SelectItem>
                    {filters.jurisdictions.map((jurisdiction) => (
                      <SelectItem key={jurisdiction} value={jurisdiction}>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3 h-3" />
                          {jurisdiction}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                  <SelectTrigger className="h-8">
                    <SelectValue placeholder="Filter by Domain" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Domains</SelectItem>
                    {filters.domains.map((domain) => (
                      <SelectItem key={domain} value={domain}>
                        <div className="flex items-center gap-2">
                          {getDomainIcon(domain)}
                          {domain}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="h-8">
                    <SelectValue placeholder="Filter by Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="DRAFT">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">DRAFT</Badge>
                        Draft
                      </div>
                    </SelectItem>
                    <SelectItem value="ACTIVE">
                      <div className="flex items-center gap-2">
                        <Badge variant="default" className="text-xs">ACTIVE</Badge>
                        Active
                      </div>
                    </SelectItem>
                    <SelectItem value="DEPRECATED">
                      <div className="flex items-center gap-2">
                        <Badge variant="destructive" className="text-xs">DEPRECATED</Badge>
                        Deprecated
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {/* Quick Stats */}
              <div className="bg-muted/50 p-3 rounded-lg">
                <div className="text-sm font-medium mb-2">Quick Stats</div>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Total Rules:</span>
                    <span className="font-medium">{metadata?.totalRules || dslRules.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Filtered:</span>
                    <span className="font-medium">{filteredRules.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Jurisdictions:</span>
                    <span className="font-medium">{metadata?.totalJurisdictions || filters.jurisdictions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domains:</span>
                    <span className="font-medium">{metadata?.totalDomains || filters.domains.length}</span>
                  </div>
                </div>
              </div>
            </div>

            <ScrollArea className="h-[400px]">
              {loading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <div>
                  {viewMode === "hierarchy" ? renderHierarchicalView() : renderListView()}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Editor */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    Rule Editor
                  </CardTitle>
                  <CardDescription>
                    {selectedRule ? (
                      <div className="flex items-center gap-2 mt-1">
                        <span>Editing: {selectedRule.name}</span>
                        <Badge variant="outline" className="text-xs">
                          <MapPin className="w-3 h-3 mr-1" />
                          {selectedRule.knowledgeObject.jurisdiction}
                        </Badge>
                        <Badge variant="outline" className={`text-xs ${getDomainColor(selectedRule.knowledgeObject.category)}`}>
                          {getDomainIcon(selectedRule.knowledgeObject.category)}
                          {selectedRule.knowledgeObject.category}
                        </Badge>
                        <Badge 
                          variant={getStatusColor(selectedRule.status)}
                          className="text-xs"
                        >
                          {selectedRule.status}
                        </Badge>
                      </div>
                    ) : (
                      "Select a rule to edit"
                    )}
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-1" />
                    Import
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    Export
                  </Button>
                  <Button onClick={handleSave} size="sm" disabled={!selectedRule}>
                    <Save className="w-4 h-4 mr-1" />
                    Save
                  </Button>
                  <Button onClick={handleCompile} size="sm" disabled={!selectedRule || isCompiling}>
                    <Play className="w-4 h-4 mr-1" />
                    {isCompiling ? "Compiling..." : "Compile"}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="editor" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="editor">Editor</TabsTrigger>
                  <TabsTrigger value="tests">Tests</TabsTrigger>
                  <TabsTrigger value="metadata">Metadata</TabsTrigger>
                  <TabsTrigger value="versions">Versions</TabsTrigger>
                </TabsList>

                <TabsContent value="editor">
                  <div className="space-y-4">
                    <Textarea
                      value={dslContent}
                      onChange={(e) => setDslContent(e.target.value)}
                      placeholder="Write your DSL rule here..."
                      className="min-h-[400px] font-mono text-sm"
                    />
                    {compileResult && (
                      <div className={`p-4 rounded-lg ${
                        compileResult.success 
                          ? "bg-green-50 border border-green-200" 
                          : "bg-red-50 border border-red-200"
                      }`}>
                        <div className="flex items-center gap-2">
                          {compileResult.success ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600" />
                          )}
                          <span className="font-medium">{compileResult.message}</span>
                        </div>
                        {compileResult.errors && (
                          <div className="mt-2 space-y-1">
                            {compileResult.errors.map((error, index) => (
                              <p key={index} className="text-sm text-red-700">• {error}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="tests">
                  <div className="space-y-4">
                    {selectedRule && selectedRule.decisionBundles.length > 0 ? (
                      <div className="space-y-3">
                        {selectedRule.decisionBundles.map((bundle) => (
                          <Card 
                            key={bundle.id} 
                            className="hover:shadow-md transition-shadow cursor-pointer group"
                            onClick={() => handleViewBundle(bundle.id)}
                          >
                            <CardHeader className="pb-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <CardTitle className="text-sm group-hover:text-primary transition-colors">
                                    {bundle.name}
                                  </CardTitle>
                                  <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge
                                    variant={bundle.status === "COMPLETED" ? "default" : "secondary"}
                                    className="text-xs"
                                  >
                                    {bundle.status}
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    {Math.round(bundle.confidence * 100)}% confidence
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="flex items-center justify-between">
                                <p className="text-xs text-muted-foreground">
                                  Created: {new Date(bundle.createdAt).toLocaleDateString()}
                                </p>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-6 text-xs"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleViewBundle(bundle.id)
                                  }}
                                >
                                  View Bundle
                                  <ExternalLink className="w-3 h-3 ml-1" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <AlertCircle className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">No decision bundles found for this rule</p>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="metadata">
                  <div className="space-y-4">
                    {selectedRule ? (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">Rule Name</label>
                          <Input value={selectedRule.name} readOnly />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Version</label>
                          <Input value={selectedRule.version} readOnly />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Jurisdiction</label>
                          <Input value={selectedRule.knowledgeObject.jurisdiction} readOnly />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Domain</label>
                          <Input value={selectedRule.knowledgeObject.category} readOnly />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Status</label>
                          <Select value={selectedRule.status}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="DRAFT">Draft</SelectItem>
                              <SelectItem value="ACTIVE">Active</SelectItem>
                              <SelectItem value="DEPRECATED">Deprecated</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Language</label>
                          <Input value={selectedRule.language} readOnly />
                        </div>
                        <div className="col-span-2">
                          <label className="text-sm font-medium">Description</label>
                          <Textarea value={selectedRule.description || ""} readOnly />
                        </div>
                        <div className="col-span-2">
                          <label className="text-sm font-medium">Knowledge Object</label>
                          <Input value={selectedRule.knowledgeObject.name} readOnly />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Created</label>
                          <Input value={new Date(selectedRule.createdAt).toLocaleDateString()} readOnly />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Last Modified</label>
                          <Input value={new Date(selectedRule.updatedAt).toLocaleDateString()} readOnly />
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">Select a rule to view metadata</p>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="versions">
                  <div className="space-y-4">
                    {selectedRule && selectedRule.ruleVersions.length > 0 ? (
                      <div className="space-y-3">
                        {selectedRule.ruleVersions.map((version) => (
                          <Card key={version.id}>
                            <CardHeader className="pb-3">
                              <div className="flex items-center justify-between">
                                <CardTitle className="text-sm">{version.version}</CardTitle>
                                <Badge
                                  variant={version.isActive ? "default" : "secondary"}
                                  className="text-xs"
                                >
                                  {version.isActive ? "Active" : "Inactive"}
                                </Badge>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <p className="text-xs text-muted-foreground mb-2">Status: {version.status}</p>
                              <details className="text-xs">
                                <summary className="cursor-pointer text-primary">View Code</summary>
                                <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-x-auto">
                                  {version.code}
                                </pre>
                              </details>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <AlertCircle className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">No versions found for this rule</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}