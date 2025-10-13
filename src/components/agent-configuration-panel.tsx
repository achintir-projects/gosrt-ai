"use client"

import { useState } from "react"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Settings, 
  Save, 
  X, 
  Zap, 
  Shield, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Target,
  Activity,
  Database
} from "lucide-react"

interface AgentConfig {
  id: string
  name: string
  type: string
  status: "running" | "stopped" | "error"
  executionThreshold: number
  successRateThreshold: number
  timeout: number
  retryCount: number
  enabled: boolean
  description: string
  parameters: {
    [key: string]: any
  }
}

interface PackConfig {
  id: string
  name: string
  status: "active" | "inactive" | "beta" | "error"
  globalTimeout: number
  maxConcurrentAgents: number
  loggingLevel: "debug" | "info" | "warn" | "error"
  alertEnabled: boolean
  alertEmail: string
  agents: AgentConfig[]
}

interface AgentConfigurationPanelProps {
  pack: PackConfig | null
  agent: AgentConfig | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (config: PackConfig | AgentConfig) => void
}

export function AgentConfigurationPanel({ 
  pack, 
  agent, 
  open, 
  onOpenChange, 
  onSave 
}: AgentConfigurationPanelProps) {
  const [config, setConfig] = useState<PackConfig | AgentConfig | null>(pack || agent)
  const [activeTab, setActiveTab] = useState("general")

  console.log("AgentConfigurationPanel rendered with props:", { pack: pack?.name, agent: agent?.name, open })

  if (!config) {
    console.log("No config provided, returning null")
    return null
  }

  const isPackConfig = 'globalTimeout' in config

  const handleSave = () => {
    if (config) {
      console.log("Saving configuration:", config)
      onSave(config)
      onOpenChange(false)
    }
  }

  const updateConfig = (updates: Partial<PackConfig | AgentConfig>) => {
    setConfig(prev => prev ? { ...prev, ...updates } : null)
  }

  const updateAgentParameter = (agentId: string, key: string, value: any) => {
    if (!isPackConfig || !config) return
    
    const updatedAgents = (config as PackConfig).agents.map(agent => 
      agent.id === agentId 
        ? { ...agent, parameters: { ...agent.parameters, [key]: value } }
        : agent
    )
    
    setConfig(prev => prev ? { ...prev, agents: updatedAgents } : null)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            {isPackConfig ? `${config.name} Pack Configuration` : `${config.name} Agent Configuration`}
          </DialogTitle>
          <DialogDescription>
            Configure settings, thresholds, and parameters for {isPackConfig ? 'the agent pack' : 'this individual agent'}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            {isPackConfig && <TabsTrigger value="agents">Agents</TabsTrigger>}
          </TabsList>

          <TabsContent value="general" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Basic Settings</CardTitle>
                <CardDescription>General configuration options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={config.name}
                      onChange={(e) => updateConfig({ name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select 
                      value={config.status} 
                      onValueChange={(value) => updateConfig({ status: value as any })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {isPackConfig ? (
                          <>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                            <SelectItem value="beta">Beta</SelectItem>
                            <SelectItem value="error">Error</SelectItem>
                          </>
                        ) : (
                          <>
                            <SelectItem value="running">Running</SelectItem>
                            <SelectItem value="stopped">Stopped</SelectItem>
                            <SelectItem value="error">Error</SelectItem>
                          </>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {!isPackConfig && (
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={(config as AgentConfig).description}
                      onChange={(e) => updateConfig({ description: e.target.value })}
                      rows={3}
                    />
                  </div>
                )}

                <div className="flex items-center space-x-2">
                  <Switch
                    id="enabled"
                    checked={config.enabled}
                    onCheckedChange={(checked) => updateConfig({ enabled: checked })}
                  />
                  <Label htmlFor="enabled">Enabled</Label>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Performance Settings
                </CardTitle>
                <CardDescription>Configure performance thresholds and limits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {isPackConfig ? (
                    <>
                      <div>
                        <Label htmlFor="globalTimeout">Global Timeout (seconds)</Label>
                        <Input
                          id="globalTimeout"
                          type="number"
                          value={(config as PackConfig).globalTimeout}
                          onChange={(e) => updateConfig({ globalTimeout: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="maxConcurrentAgents">Max Concurrent Agents</Label>
                        <Input
                          id="maxConcurrentAgents"
                          type="number"
                          value={(config as PackConfig).maxConcurrentAgents}
                          onChange={(e) => updateConfig({ maxConcurrentAgents: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <Label htmlFor="executionThreshold">Execution Threshold (ms)</Label>
                        <Input
                          id="executionThreshold"
                          type="number"
                          value={(config as AgentConfig).executionThreshold}
                          onChange={(e) => updateConfig({ executionThreshold: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="successRateThreshold">Success Rate Threshold (%)</Label>
                        <Input
                          id="successRateThreshold"
                          type="number"
                          value={(config as AgentConfig).successRateThreshold}
                          onChange={(e) => updateConfig({ successRateThreshold: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="timeout">Timeout (seconds)</Label>
                        <Input
                          id="timeout"
                          type="number"
                          value={(config as AgentConfig).timeout}
                          onChange={(e) => updateConfig({ timeout: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="retryCount">Retry Count</Label>
                        <Input
                          id="retryCount"
                          type="number"
                          value={(config as AgentConfig).retryCount}
                          onChange={(e) => updateConfig({ retryCount: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Alert Configuration
                </CardTitle>
                <CardDescription>Configure alert settings and notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="alertEnabled"
                    checked={isPackConfig ? (config as PackConfig).alertEnabled : true}
                    onCheckedChange={(checked) => isPackConfig && updateConfig({ alertEnabled: checked })}
                  />
                  <Label htmlFor="alertEnabled">Enable Alerts</Label>
                </div>

                {isPackConfig && (
                  <div>
                    <Label htmlFor="alertEmail">Alert Email</Label>
                    <Input
                      id="alertEmail"
                      type="email"
                      value={(config as PackConfig).alertEmail}
                      onChange={(e) => updateConfig({ alertEmail: e.target.value })}
                      placeholder="alerts@example.com"
                    />
                  </div>
                )}

                <div>
                  <Label>Alert Conditions</Label>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center justify-between p-2 border rounded">
                      <span className="text-sm">High failure rate</span>
                      <Badge variant="outline">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 border rounded">
                      <span className="text-sm">Slow execution time</span>
                      <Badge variant="outline">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 border rounded">
                      <span className="text-sm">Agent offline</span>
                      <Badge variant="outline">Enabled</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {isPackConfig && (
            <TabsContent value="agents" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Individual Agent Configuration
                  </CardTitle>
                  <CardDescription>Configure settings for each agent in the pack</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {(config as PackConfig).agents.map((agent) => (
                    <div key={agent.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium">{agent.name}</h4>
                          <p className="text-sm text-muted-foreground">{agent.type}</p>
                        </div>
                        <Badge 
                          variant={agent.status === "running" ? "default" : agent.status === "error" ? "destructive" : "secondary"}
                        >
                          {agent.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Execution Threshold (ms)</Label>
                          <Input
                            type="number"
                            value={agent.executionThreshold}
                            onChange={(e) => updateAgentParameter(agent.id, 'executionThreshold', parseInt(e.target.value) || 0)}
                          />
                        </div>
                        <div>
                          <Label>Success Rate Threshold (%)</Label>
                          <Input
                            type="number"
                            value={agent.successRateThreshold}
                            onChange={(e) => updateAgentParameter(agent.id, 'successRateThreshold', parseInt(e.target.value) || 0)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>

        <div className="flex justify-end space-x-2 mt-6">
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
          >
            Save Configuration
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}