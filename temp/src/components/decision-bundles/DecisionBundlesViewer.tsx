'use client';

import { useState, useEffect, useCallback, Key } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, Filter, Download, Eye, Edit, Trash2, Plus, RefreshCw, Users, Globe, FileText, TrendingUp, AlertCircle } from 'lucide-react';

interface DecisionBundle {
  bundle_id: string;
  tenant_id: string;
  jurisdiction: string;
  agent_type: string;
  model_version: string;
  input_hash: string;
  output_hash: string;
  ko_refs: string[];
  dsl_rule_refs: string[];
  policy_verdicts: Record<string, string>;
  explainability: {
    method: string;
    top_features: string[];
  };
  drift_score: number;
  fairness_metrics: {
    group_gap: number;
  };
  data_residency: string;
  timestamp: string;
  replay_time: number;
  replay_status: string;
  digital_signature: string;
  provenance: {
    knowledge_objects: Array<{
      ko_id: string;
      title: string;
      confidence: string;
      publisher: string;
      effective_date: string;
    }>;
    rule_lineage: Array<{
      rule_id: string;
      rule_name: string;
      compilation_timestamp: string;
      status: string;
    }>;
  };
}

interface PaginationData {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface FilterOptions {
  agentTypes: string[];
  jurisdictions: string[];
}

interface APIResponse {
  success: boolean;
  data: {
    decisionBundles: DecisionBundle[];
    pagination: PaginationData;
    filters: FilterOptions;
    statistics: {
      totalBundles: number;
      filteredBundles: number;
      totalPages: number;
      successRate: number;
      averageDriftScore: number;
      agentTypes: number;
      jurisdictions: number;
    };
    metadata: {
      cached: boolean;
      cacheTimestamp: number;
      version: string;
      generatedAt: string;
    };
  };
  timestamp: number;
}

export default function DecisionBundlesViewer() {
  const [bundles, setBundles] = useState<DecisionBundle[]>([]);
  const [pagination, setPagination] = useState<PaginationData>({
    total: 0,
    page: 1,
    limit: 500,
    totalPages: 0
  });
  const [filters, setFilters] = useState<FilterOptions>({
    agentTypes: [],
    jurisdictions: []
  });
  const [statistics, setStatistics] = useState({
    totalBundles: 0,
    filteredBundles: 0,
    totalPages: 0,
    successRate: 0,
    averageDriftScore: 0,
    agentTypes: 0,
    jurisdictions: 0
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    jurisdiction: '',
    agentType: ''
  });
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // Memoize fetchBundles to prevent unnecessary re-renders
  const fetchBundles = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '500' // Use 500 to show more bundles
      });

      // Add filter parameters
      if (selectedFilters.jurisdiction) {
        params.append('jurisdiction', selectedFilters.jurisdiction);
      }

      if (selectedFilters.agentType) {
        params.append('agent_type', selectedFilters.agentType);
      }

      if (searchTerm) {
        params.append('search', searchTerm);
      }

      console.log('🔍 Fetching with params:', {
        page: page.toString(),
        limit: '500',
        jurisdiction: selectedFilters.jurisdiction || 'ALL',
        agent_type: selectedFilters.agentType || 'ALL',
        search: searchTerm || 'NONE'
      });

      const response = await fetch(`/api/decision-bundles?${params}`);
      const data: APIResponse = await response.json();

      if (data.success && data.data) {
        setBundles(data.data.decisionBundles);
        setPagination(data.data.pagination);
        setFilters(data.data.filters);
        setStatistics(data.data.statistics);
        setLastUpdated(new Date());
        
        console.log('✅ API Response:', {
          bundles: data.data.decisionBundles.length,
          total: data.data.pagination.total,
          jurisdictions: data.data.filters.jurisdictions.length,
          agentTypes: data.data.filters.agentTypes.length,
          statistics: data.data.statistics
        });
      } else {
        console.error('❌ API Response error:', data);
      }
    } catch (error) {
      console.error('❌ Error fetching bundles:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedFilters, searchTerm]);

  // Effect to fetch bundles when filters or search term changes
  useEffect(() => {
    fetchBundles();
  }, [fetchBundles]);

  const handlePageChange = (page: number) => {
    console.log('📄 Page changed to:', page);
    fetchBundles(page);
  };

  const handleFilterChange = (filterType: string, value: string) => {
    console.log(`🎛️ Filter changed: ${filterType} = ${value}`);
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    // Reset to first page when filter changes
    setTimeout(() => {
      fetchBundles(1);
    }, 100); // Small delay to ensure state update
  };

  const handleSearchChange = (value: string) => {
    console.log(`🔍 Search changed to: ${value}`);
    setSearchTerm(value);
  };

  const resetFilters = () => {
    console.log('🔄 Resetting filters');
    setSelectedFilters({
      jurisdiction: '',
      agentType: ''
    });
    setSearchTerm('');
    setTimeout(() => {
      fetchBundles(1);
    }, 100);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict.toLowerCase()) {
      case 'compliant': return 'bg-green-100 text-green-800';
      case 'non_compliant': return 'bg-red-100 text-red-800';
      case 'requires_review': return 'bg-yellow-100 text-yellow-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      case 'processed': return 'bg-green-100 text-green-800';
      case 'within_threshold': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Calculate filtered statistics
  const filteredStats = {
    totalBundles: statistics.totalBundles,
    filteredBundles: bundles.length,
    jurisdictions: selectedFilters.jurisdiction ? 1 : filters.jurisdictions.length,
    agentTypes: selectedFilters.agentType ? 1 : filters.agentTypes.length,
    successRate: statistics.successRate,
    averageDriftScore: statistics.averageDriftScore
  };

  // Force re-render key
  const componentKey = `${lastUpdated.getTime()}-${bundles.length}-${selectedFilters.jurisdiction}-${selectedFilters.agentType}-${searchTerm}`;

  return (
    <div key={componentKey} className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Decision Bundles Viewer</h1>
          <p className="text-gray-600 mt-2">
            Browse and manage {statistics.totalBundles.toLocaleString()} decision bundles across {filters.jurisdictions.length} jurisdictions and {filters.agentTypes.length} agent types
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={resetFilters}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset Filters
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Bundle
          </Button>
        </div>
      </div>

      {/* Debug Info */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <div className="text-sm">
              <strong>Debug Info:</strong> Showing {bundles.length} bundles | Total: {statistics.totalBundles} | 
              Jurisdictions: {filters.jurisdictions.length} | Agent Types: {filters.agentTypes.length} | 
              Selected: {selectedFilters.jurisdiction || 'All'} / {selectedFilters.agentType || 'All'}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{statistics.totalBundles.toLocaleString()}</div>
                <p className="text-sm text-gray-600">Total Bundles</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-green-600" />
              <div>
                <div className="text-2xl font-bold">{filteredStats.filteredBundles.toLocaleString()}</div>
                <p className="text-sm text-gray-600">Filtered</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4 text-purple-600" />
              <div>
                <div className="text-2xl font-bold">{filteredStats.jurisdictions}</div>
                <p className="text-sm text-gray-600">Jurisdictions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-orange-600" />
              <div>
                <div className="text-2xl font-bold">{filteredStats.agentTypes}</div>
                <p className="text-sm text-gray-600">Agent Types</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <div>
                <div className="text-2xl font-bold">{(statistics.successRate * 100).toFixed(1)}%</div>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="h-4 w-4 bg-yellow-500 rounded-full" />
              <div>
                <div className="text-2xl font-bold">{statistics.averageDriftScore.toFixed(3)}</div>
                <p className="text-sm text-gray-600">Avg Drift</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search bundles..."
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedFilters.jurisdiction} onValueChange={(value) => handleFilterChange('jurisdiction', value)}>
              <SelectTrigger>
                <SelectValue placeholder="All Jurisdictions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Jurisdictions ({filters.jurisdictions.length})</SelectItem>
                {filters.jurisdictions.map((jurisdiction) => (
                  <SelectItem key={jurisdiction} value={jurisdiction}>
                    {jurisdiction}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedFilters.agentType} onValueChange={(value) => handleFilterChange('agentType', value)}>
              <SelectTrigger>
                <SelectValue placeholder="All Agent Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Agent Types ({filters.agentTypes.length})</SelectItem>
                {filters.agentTypes.map((agentType) => (
                  <SelectItem key={agentType} value={agentType}>
                    {agentType}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                Showing: {bundles.length} of {pagination.total.toLocaleString()}
              </span>
              {loading && (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bundles Table */}
      <Card>
        <CardHeader>
          <CardTitle>Decision Bundles ({bundles.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && bundles.length === 0 ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <ScrollArea className="h-96">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bundle ID</TableHead>
                    <TableHead>Jurisdiction</TableHead>
                    <TableHead>Agent Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Verdict</TableHead>
                    <TableHead>Drift Score</TableHead>
                    <TableHead>Rules</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bundles.map((bundle) => (
                    <TableRow key={bundle.bundle_id}>
                      <TableCell className="font-mono text-sm">{bundle.bundle_id}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{bundle.jurisdiction}</Badge>
                      </TableCell>
                      <TableCell>{bundle.agent_type}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(bundle.replay_status)}>
                          {bundle.replay_status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {Object.entries(bundle.policy_verdicts).map(([key, verdict]) => (
                          <Badge key={key} className={getVerdictColor(verdict)}>
                            {verdict}
                          </Badge>
                        ))}
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{bundle.drift_score.toFixed(3)}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{bundle.dsl_rule_refs.length}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <Card>
          <CardContent className="p-4">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious 
                    onClick={() => handlePageChange(pagination.page - 1)}
                    className={pagination.page <= 1 ? 'pointer-events-none opacity-50' : ''}
                  />
                </PaginationItem>
                {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <PaginationItem key={page}>
                      <PaginationLink
                        onClick={() => handlePageChange(page)}
                        isActive={page === pagination.page}
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  );
                })}
                <PaginationItem>
                  <PaginationNext 
                    onClick={() => handlePageChange(pagination.page + 1)}
                    className={pagination.page >= pagination.totalPages ? 'pointer-events-none opacity-50' : ''}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
            <div className="text-center text-sm text-gray-600 mt-2">
              Page {pagination.page} of {pagination.totalPages} (Showing {bundles.length} of {pagination.total.toLocaleString()} bundles)
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
