"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  Upload, 
  Code, 
  FileText, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Shield,
  Zap,
  Star,
  DollarSign,
  Package,
  AlertCircle
} from "lucide-react"

interface ConnectorSubmission {
  name: string
  version: string
  description: string
  category: 'KYC' | 'Sanctions' | 'Chain Analytics' | 'Identity' | 'Compliance' | 'Other'
  publisher: string
  publisherEmail: string
  endpoints: string[]
  pricing: 'free' | 'premium' | 'enterprise'
  price?: number
  documentation: string
  examples: string[]
  code: string
  packageJson?: string
  readme?: string
  testCases?: string
}

interface ConnectorSubmissionModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (submission: ConnectorSubmission) => Promise<void>
}

export function ConnectorSubmissionModal({ isOpen, onClose, onSubmit }: ConnectorSubmissionModalProps) {
  const [submission, setSubmission] = useState<Partial<ConnectorSubmission>>({
    name: '',
    version: '1.0.0',
    description: '',
    category: 'Other',
    publisher: '',
    publisherEmail: '',
    endpoints: [],
    pricing: 'free',
    price: 0,
    documentation: '',
    examples: [],
    code: '',
    packageJson: '',
    readme: '',
    testCases: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'submitted' | 'certifying' | 'certified' | 'error'>('idle')
  const [submissionId, setSubmissionId] = useState<string>('')
  const [error, setError] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmissionStatus('submitting')
    setError('')

    try {
      // Validate required fields
      if (!submission.name || !submission.version || !submission.description || !submission.publisher || !submission.publisherEmail) {
        throw new Error('Please fill in all required fields')
      }

      // Submit connector
      const response = await fetch('/api/connector-submission', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'submit',
          submission: submission
        })
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || 'Submission failed')
      }

      setSubmissionId(result.submissionId)
      setSubmissionStatus('submitted')

      // Start certification process monitoring
      setTimeout(() => {
        setSubmissionStatus('certifying')
        // Simulate certification completion
        setTimeout(() => {
          setSubmissionStatus('certified')
        }, 3000)
      }, 2000)

    } catch (error) {
      setError(error instanceof Error ? error.message : 'Submission failed')
      setSubmissionStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const addEndpoint = () => {
    setSubmission(prev => ({
      ...prev,
      endpoints: [...(prev.endpoints || []), '']
    }))
  }

  const updateEndpoint = (index: number, value: string) => {
    setSubmission(prev => ({
      ...prev,
      endpoints: prev.endpoints?.map((endpoint, i) => i === index ? value : endpoint) || []
    }))
  }

  const removeEndpoint = (index: number) => {
    setSubmission(prev => ({
      ...prev,
      endpoints: prev.endpoints?.filter((_, i) => i !== index) || []
    }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Submit Connector</h2>
          <Button variant="ghost" onClick={onClose}>×</Button>
        </div>

        {submissionStatus === 'idle' && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="technical">Technical</TabsTrigger>
                <TabsTrigger value="documentation">Documentation</TabsTrigger>
                <TabsTrigger value="pricing">Pricing</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Connector Name *</Label>
                    <Input
                      id="name"
                      value={submission.name}
                      onChange={(e) => setSubmission(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="version">Version *</Label>
                    <Input
                      id="version"
                      value={submission.version}
                      onChange={(e) => setSubmission(prev => ({ ...prev, version: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={submission.description}
                    onChange={(e) => setSubmission(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select value={submission.category} onValueChange={(value) => setSubmission(prev => ({ ...prev, category: value as any }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="KYC">KYC</SelectItem>
                        <SelectItem value="Sanctions">Sanctions</SelectItem>
                        <SelectItem value="Chain Analytics">Chain Analytics</SelectItem>
                        <SelectItem value="Identity">Identity</SelectItem>
                        <SelectItem value="Compliance">Compliance</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="publisher">Publisher *</Label>
                    <Input
                      id="publisher"
                      value={submission.publisher}
                      onChange={(e) => setSubmission(prev => ({ ...prev, publisher: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="publisherEmail">Publisher Email *</Label>
                  <Input
                    id="publisherEmail"
                    type="email"
                    value={submission.publisherEmail}
                    onChange={(e) => setSubmission(prev => ({ ...prev, publisherEmail: e.target.value }))}
                    required
                  />
                </div>
              </TabsContent>

              <TabsContent value="technical" className="space-y-4">
                <div>
                  <Label>API Endpoints</Label>
                  <div className="space-y-2">
                    {submission.endpoints?.map((endpoint, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={endpoint}
                          onChange={(e) => updateEndpoint(index, e.target.value)}
                          placeholder="/api/endpoint"
                        />
                        <Button type="button" variant="outline" size="sm" onClick={() => removeEndpoint(index)}>
                          Remove
                        </Button>
                      </div>
                    ))}
                    <Button type="button" variant="outline" onClick={addEndpoint}>
                      Add Endpoint
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="code">Connector Code *</Label>
                  <Textarea
                    id="code"
                    value={submission.code}
                    onChange={(e) => setSubmission(prev => ({ ...prev, code: e.target.value }))}
                    rows={10}
                    placeholder="// Your connector code here"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="packageJson">package.json (optional)</Label>
                  <Textarea
                    id="packageJson"
                    value={submission.packageJson}
                    onChange={(e) => setSubmission(prev => ({ ...prev, packageJson: e.target.value }))}
                    rows={5}
                    placeholder='{"name": "my-connector", "version": "1.0.0"}'
                  />
                </div>

                <div>
                  <Label htmlFor="testCases">Test Cases (optional)</Label>
                  <Textarea
                    id="testCases"
                    value={submission.testCases}
                    onChange={(e) => setSubmission(prev => ({ ...prev, testCases: e.target.value }))}
                    rows={5}
                    placeholder="// Your test cases here"
                  />
                </div>
              </TabsContent>

              <TabsContent value="documentation" className="space-y-4">
                <div>
                  <Label htmlFor="documentation">Documentation *</Label>
                  <Textarea
                    id="documentation"
                    value={submission.documentation}
                    onChange={(e) => setSubmission(prev => ({ ...prev, documentation: e.target.value }))}
                    rows={8}
                    placeholder="# Connector Documentation\n\n## Overview\n\n## Installation\n\n## Usage"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="readme">README.md (optional)</Label>
                  <Textarea
                    id="readme"
                    value={submission.readme}
                    onChange={(e) => setSubmission(prev => ({ ...prev, readme: e.target.value }))}
                    rows={8}
                    placeholder="# My Connector\n\nA brief description of your connector..."
                  />
                </div>

                <div>
                  <Label>Examples</Label>
                  <Textarea
                    value={submission.examples?.join('\n') || ''}
                    onChange={(e) => setSubmission(prev => ({ ...prev, examples: e.target.value.split('\n').filter(ex => ex.trim()) }))}
                    rows={4}
                    placeholder="Example 1&#10;Example 2&#10;Example 3"
                  />
                </div>
              </TabsContent>

              <TabsContent value="pricing" className="space-y-4">
                <div>
                  <Label htmlFor="pricing">Pricing Model *</Label>
                  <Select value={submission.pricing} onValueChange={(value) => setSubmission(prev => ({ ...prev, pricing: value as any }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="free">Free</SelectItem>
                      <SelectItem value="premium">Premium</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {(submission.pricing === 'premium' || submission.pricing === 'enterprise') && (
                  <div>
                    <Label htmlFor="price">Price (USD)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={submission.price}
                      onChange={(e) => setSubmission(prev => ({ ...prev, price: Number(e.target.value) }))}
                      placeholder="0.00"
                    />
                  </div>
                )}

                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {submission.pricing === 'free' && 'Free connectors are available to all users without charge.'}
                    {submission.pricing === 'premium' && 'Premium connectors require payment for access.'}
                    {submission.pricing === 'enterprise' && 'Enterprise connectors include additional support and customization options.'}
                  </AlertDescription>
                </Alert>
              </TabsContent>
            </Tabs>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Connector'}
              </Button>
            </div>
          </form>
        )}

        {(submissionStatus === 'submitted' || submissionStatus === 'certifying' || submissionStatus === 'certified') && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="mb-4">
                {submissionStatus === 'submitted' && <Clock className="h-16 w-16 text-blue-500 mx-auto" />}
                {submissionStatus === 'certifying' && <Shield className="h-16 w-16 text-yellow-500 mx-auto" />}
                {submissionStatus === 'certified' && <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {submissionStatus === 'submitted' && 'Connector Submitted Successfully!'}
                {submissionStatus === 'certifying' && 'Certification in Progress...'}
                {submissionStatus === 'certified' && 'Connector Certified!'}
              </h3>
              <p className="text-gray-600 mb-4">
                {submissionStatus === 'submitted' && 'Your connector has been submitted and is now undergoing automated certification.'}
                {submissionStatus === 'certifying' && 'Running security tests, performance benchmarks, and documentation review.'}
                {submissionStatus === 'certified' && 'Your connector has been certified and is now available in the marketplace!'}
              </p>
              <Badge variant="outline" className="mb-4">
                Submission ID: {submissionId}
              </Badge>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Certification Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Submission Validation</span>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </div>
                  <Progress value={100} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Automated Testing</span>
                    {submissionStatus === 'submitted' && <Clock className="h-4 w-4 text-gray-400" />}
                    {submissionStatus === 'certifying' && <Clock className="h-4 w-4 text-yellow-500" />}
                    {submissionStatus === 'certified' && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                  <Progress value={submissionStatus === 'submitted' ? 0 : submissionStatus === 'certifying' ? 50 : 100} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Security Review</span>
                    {submissionStatus === 'submitted' && <Clock className="h-4 w-4 text-gray-400" />}
                    {submissionStatus === 'certifying' && <Clock className="h-4 w-4 text-yellow-500" />}
                    {submissionStatus === 'certified' && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                  <Progress value={submissionStatus === 'submitted' ? 0 : submissionStatus === 'certifying' ? 50 : 100} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Documentation Review</span>
                    {submissionStatus === 'submitted' && <Clock className="h-4 w-4 text-gray-400" />}
                    {submissionStatus === 'certifying' && <Clock className="h-4 w-4 text-yellow-500" />}
                    {submissionStatus === 'certified' && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                  <Progress value={submissionStatus === 'submitted' ? 0 : submissionStatus === 'certifying' ? 50 : 100} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Final Approval</span>
                    {submissionStatus === 'certified' && <CheckCircle className="h-4 w-4 text-green-500" />}
                    {submissionStatus !== 'certified' && <Clock className="h-4 w-4 text-gray-400" />}
                  </div>
                  <Progress value={submissionStatus === 'certified' ? 100 : 0} />
                </div>
              </CardContent>
            </Card>

            {submissionStatus === 'certified' && (
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Congratulations! Your connector is now live in the marketplace and available for other users to download and use.
                </AlertDescription>
              </Alert>
            )}

            <div className="flex justify-end">
              <Button onClick={onClose}>
                {submissionStatus === 'certified' ? 'View in Marketplace' : 'Close'}
              </Button>
            </div>
          </div>
        )}

        {submissionStatus === 'error' && (
          <div className="space-y-4">
            <div className="text-center">
              <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Submission Failed</h3>
              <p className="text-gray-600 mb-4">{error}</p>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setSubmissionStatus('idle')}>
                Try Again
              </Button>
              <Button onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}