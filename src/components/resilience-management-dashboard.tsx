'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Shield, 
  RefreshCw, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Zap,
  Database,
  Brain,
  ArrowRight,
  Settings,
  Eye,
  Clock,
  TrendingDown,
  BarChart3,
  Calendar
} from 'lucide-react';

interface ModelChampion {
  id: string;
  name: string;
  type: 'classification' | 'regression' | 'clustering' | 'anomaly_detection';
  status: 'active' | 'standby' | 'training' | 'error';
  accuracy: number;
  latency: number;
  uptime: number;
  lastRollback?: string;
}

interface RecoveryPoint {
  id: string;
  timestamp: string;
  model: string;
  reason: 'error' | 'performance' | 'manual';
  success: boolean;
  duration: number;
}

export default function ResilienceManagementDashboard() {
  const [selectedTab, setSelectedTab] = useState('champions');
  const [selectedRecoveryPoint, setSelectedRecoveryPoint] = useState<RecoveryPoint | null>(null);
  const [showThresholdDialog, setShowThresholdDialog] = useState(false);
  const [showTrainingDialog, setShowTrainingDialog] = useState(false);

  // Mock data for model champions
  const [modelChampions, setModelChampions] = useState<ModelChampion[]>([
    {
      id: '1',
      name: 'AML Risk Classification',
      type: 'classification',
      status: 'active',
      accuracy: 98.5,
      latency: 45,
      uptime: 99.99,
      lastRollback: '2025-10-15T10:30:00Z'
    },
    {
      id: '2',
      name: 'Transaction Anomaly Detection',
      type: 'anomaly_detection',
      status: 'standby',
      accuracy: 96.2,
      latency: 32,
      uptime: 99.95
    },
    {
      id: '3',
      name: 'Customer Segmentation',
      type: 'clustering',
      status: 'training',
      accuracy: 94.8,
      latency: 120,
      uptime: 98.7
    },
    {
      id: '4',
      name: 'Credit Risk Scoring',
      type: 'regression',
      status: 'active',
      accuracy: 97.1,
      latency: 68,
      uptime: 99.98
    }
  ]);

  // Mock data for recovery points
  const [recoveryPoints, setRecoveryPoints] = useState<RecoveryPoint[]>([
    {
      id: '1',
      timestamp: '2025-10-15T10:30:00Z',
      model: 'AML Risk Classification',
      reason: 'error',
      success: true,
      duration: 2300
    },
    {
      id: '2',
      timestamp: '2025-10-14T15:45:00Z',
      model: 'Transaction Anomaly Detection',
      reason: 'performance',
      success: true,
      duration: 1800
    },
    {
      id: '3',
      timestamp: '2025-10-13T09:20:00Z',
      model: 'Customer Segmentation',
      reason: 'manual',
      success: true,
      duration: 950
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'standby': return 'bg-yellow-500';
      case 'training': return 'bg-blue-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'classification': return <Brain className="w-4 h-4" />;
      case 'regression': return <Activity className="w-4 h-4" />;
      case 'clustering': return <Database className="w-4 h-4" />;
      case 'anomaly_detection': return <AlertTriangle className="w-4 h-4" />;
      default: return <Shield className="w-4 h-4" />;
    }
  };

  const handleManualRollback = async (modelId: string) => {
    try {
      // Simulate API call for rollback
      const response = await fetch('/api/self-healing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'rollback', modelId })
      });
      
      if (response.ok) {
        // Update local state to show rollback in progress
        setModelChampions(prev => prev.map(model => 
          model.id === modelId 
            ? { ...model, status: 'standby' as const, lastRollback: new Date().toISOString() }
            : model
        ));
        
        // Show success message
        alert(`Rollback initiated successfully for model ${modelId}. The system will switch to the standby model.`);
      } else {
        alert('Failed to initiate rollback. Please try again.');
      }
    } catch (error) {
      console.error('Rollback error:', error);
      alert('Network error during rollback. Please check your connection.');
    }
  };

  const handleModelTraining = async (modelId: string) => {
    try {
      // Simulate API call for training
      const response = await fetch('/api/self-healing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'train', modelId })
      });
      
      if (response.ok) {
        // Update local state to show training in progress
        setModelChampions(prev => prev.map(model => 
          model.id === modelId 
            ? { ...model, status: 'training' as const }
            : model
        ));
        
        // Show success message
        alert(`Training initiated successfully for model ${modelId}. The model will be retrained with the latest data.`);
        
        // Simulate training completion after 3 seconds
        setTimeout(() => {
          setModelChampions(prev => prev.map(model => 
            model.id === modelId 
              ? { ...model, status: 'active' as const, accuracy: Math.min(99.9, model.accuracy + 0.5) }
              : model
          ));
        }, 3000);
      } else {
        alert('Failed to initiate training. Please try again.');
      }
    } catch (error) {
      console.error('Training error:', error);
      alert('Network error during training. Please check your connection.');
    }
  };

  const handleViewDetails = (recoveryPoint: RecoveryPoint) => {
    setSelectedRecoveryPoint(recoveryPoint);
  };

  const handleConfigureThresholds = () => {
    setShowThresholdDialog(true);
  };

  const handleTrainingSchedule = () => {
    setShowTrainingDialog(true);
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Resilience Management</h1>
          <p className="text-muted-foreground">
            Multi-model champion system with automated rollback and recovery capabilities
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1">
            <Shield className="w-3 h-3 mr-1" />
            Protected
          </Badge>
          <Badge variant="secondary" className="px-3 py-1">
            <Activity className="w-3 h-3 mr-1" />
            Active
          </Badge>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Models</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{modelChampions.filter(m => m.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground">of {modelChampions.length} total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.97%</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recovery Events</CardTitle>
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recoveryPoints.length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">51ms</div>
            <p className="text-xs text-muted-foreground">Across all models</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="champions">Model Champions</TabsTrigger>
          <TabsTrigger value="recovery">Recovery Points</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="champions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Multi-Model Champions</CardTitle>
              <CardDescription>
                Active and standby models with automatic failover capabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {modelChampions.map((model) => (
                  <div key={model.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(model.status)}`} />
                      <div className="flex items-center space-x-2">
                        {getTypeIcon(model.type)}
                        <div>
                          <p className="font-medium">{model.name}</p>
                          <p className="text-sm text-muted-foreground capitalize">{model.type.replace('_', ' ')}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm font-medium">{model.accuracy}%</p>
                        <p className="text-xs text-muted-foreground">Accuracy</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{model.latency}ms</p>
                        <p className="text-xs text-muted-foreground">Latency</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{model.uptime}%</p>
                        <p className="text-xs text-muted-foreground">Uptime</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleManualRollback(model.id)}
                        >
                          <RefreshCw className="w-4 h-4 mr-1" />
                          Rollback
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleModelTraining(model.id)}
                        >
                          <Brain className="w-4 h-4 mr-1" />
                          Train
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recovery" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recovery History</CardTitle>
              <CardDescription>
                Automated rollback events and system recovery points
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recoveryPoints.map((recovery) => (
                  <div key={recovery.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${recovery.success ? 'bg-green-500' : 'bg-red-500'}`} />
                      <div>
                        <p className="font-medium">{recovery.model}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatTimestamp(recovery.timestamp)} • {recovery.reason}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm font-medium">{recovery.duration}ms</p>
                        <p className="text-xs text-muted-foreground">Duration</p>
                      </div>
                      <Badge variant={recovery.success ? "default" : "destructive"}>
                        {recovery.success ? "Success" : "Failed"}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleViewDetails(recovery)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Auto-Rollback Settings
                </CardTitle>
                <CardDescription>
                  Configure automatic rollback triggers and thresholds
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Error Rate Threshold</span>
                    <span className="text-blue-600">5%</span>
                  </div>
                  <Progress value={5} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Latency Threshold</span>
                    <span className="text-blue-600">100ms</span>
                  </div>
                  <Progress value={30} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Accuracy Threshold</span>
                    <span className="text-blue-600">90%</span>
                  </div>
                  <Progress value={90} className="h-2" />
                </div>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={handleConfigureThresholds}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Configure Thresholds
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Model Training
                </CardTitle>
                <CardDescription>
                  Automated retraining and model optimization settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Retraining Interval</span>
                    <span className="text-blue-600">24 hours</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Data Freshness</span>
                    <span className="text-blue-600">1 hour</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Performance Drift</span>
                    <span className="text-blue-600">2%</span>
                  </div>
                </div>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={handleTrainingSchedule}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Training Schedule
                </Button>
              </CardContent>
            </Card>
          </div>

          <Alert>
            <Shield className="h-4 w-4" />
            <AlertDescription>
              The resilience engine continuously monitors all model champions and automatically triggers rollbacks when performance thresholds are breached. System uptime is maintained at 99.97% with sub-second recovery times.
            </AlertDescription>
          </Alert>
        </TabsContent>
      </Tabs>

      {/* Recovery Details Dialog */}
      <Dialog open={!!selectedRecoveryPoint} onOpenChange={() => setSelectedRecoveryPoint(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <RefreshCw className="h-5 w-5" />
              Recovery Point Details
            </DialogTitle>
            <DialogDescription>
              Detailed information about the recovery event
            </DialogDescription>
          </DialogHeader>
          {selectedRecoveryPoint && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Model</Label>
                  <p className="text-sm text-muted-foreground">{selectedRecoveryPoint.model}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Timestamp</Label>
                  <p className="text-sm text-muted-foreground">{formatTimestamp(selectedRecoveryPoint.timestamp)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Reason</Label>
                  <Badge variant={selectedRecoveryPoint.reason === 'error' ? 'destructive' : 'outline'}>
                    {selectedRecoveryPoint.reason}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Duration</Label>
                  <p className="text-sm text-muted-foreground">{selectedRecoveryPoint.duration}ms</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Status</Label>
                <Badge variant={selectedRecoveryPoint.success ? 'default' : 'destructive'} className="mt-1">
                  {selectedRecoveryPoint.success ? 'Success' : 'Failed'}
                </Badge>
              </div>
              <div>
                <Label className="text-sm font-medium">Recovery Log</Label>
                <div className="mt-1 p-3 bg-muted rounded-md text-sm">
                  <p>[{formatTimestamp(selectedRecoveryPoint.timestamp)}] Recovery initiated for {selectedRecoveryPoint.model}</p>
                  <p>[{formatTimestamp(selectedRecoveryPoint.timestamp)}] Reason: {selectedRecoveryPoint.reason}</p>
                  <p>[{formatTimestamp(selectedRecoveryPoint.timestamp)}] Switching to standby model...</p>
                  <p>[{formatTimestamp(selectedRecoveryPoint.timestamp)}] Recovery completed in {selectedRecoveryPoint.duration}ms</p>
                  <p>[{formatTimestamp(selectedRecoveryPoint.timestamp)}] System stability restored</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Threshold Configuration Dialog */}
      <Dialog open={showThresholdDialog} onOpenChange={setShowThresholdDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Configure Thresholds
            </DialogTitle>
            <DialogDescription>
              Set automatic rollback triggers and performance thresholds
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="error-rate">Error Rate Threshold (%)</Label>
              <Input id="error-rate" type="number" defaultValue="5" min="0" max="100" />
            </div>
            <div>
              <Label htmlFor="latency">Latency Threshold (ms)</Label>
              <Input id="latency" type="number" defaultValue="100" min="0" />
            </div>
            <div>
              <Label htmlFor="accuracy">Accuracy Threshold (%)</Label>
              <Input id="accuracy" type="number" defaultValue="90" min="0" max="100" />
            </div>
            <div>
              <Label htmlFor="uptime">Uptime Threshold (%)</Label>
              <Input id="uptime" type="number" defaultValue="99" min="0" max="100" />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowThresholdDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                setShowThresholdDialog(false);
                alert('Thresholds updated successfully!');
              }}>
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Training Schedule Dialog */}
      <Dialog open={showTrainingDialog} onOpenChange={setShowTrainingDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Training Schedule
            </DialogTitle>
            <DialogDescription>
              Configure automated retraining and model optimization settings
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="retraining-interval">Retraining Interval</Label>
              <Select defaultValue="24">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 hour</SelectItem>
                  <SelectItem value="6">6 hours</SelectItem>
                  <SelectItem value="12">12 hours</SelectItem>
                  <SelectItem value="24">24 hours</SelectItem>
                  <SelectItem value="168">1 week</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="data-freshness">Data Freshness</Label>
              <Select defaultValue="1">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.5">30 minutes</SelectItem>
                  <SelectItem value="1">1 hour</SelectItem>
                  <SelectItem value="2">2 hours</SelectItem>
                  <SelectItem value="6">6 hours</SelectItem>
                  <SelectItem value="24">24 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="performance-drift">Performance Drift Threshold (%)</Label>
              <Input id="performance-drift" type="number" defaultValue="2" min="0" max="50" step="0.1" />
            </div>
            <div>
              <Label htmlFor="min-accuracy">Minimum Accuracy (%)</Label>
              <Input id="min-accuracy" type="number" defaultValue="85" min="0" max="100" />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowTrainingDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                setShowTrainingDialog(false);
                alert('Training schedule updated successfully!');
              }}>
                Save Schedule
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}