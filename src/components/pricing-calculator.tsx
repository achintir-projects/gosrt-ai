'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Calculator, Info, DollarSign, TrendingUp, Users, Settings, Server, Headphones, Plus } from 'lucide-react';
import { PricingEngine, PricingInput, PricingResult, CountryPack } from '@/lib/pricing-engine';

export default function PricingCalculator() {
  // GOSRT Supported Countries (51 countries as mentioned in platform overview)
  const countries = [
    // North America (3)
    { code: 'US', name: 'United States' },
    { code: 'CA', name: 'Canada' },
    { code: 'MX', name: 'Mexico' },
    
    // Europe (20)
    { code: 'GB', name: 'United Kingdom' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'IT', name: 'Italy' },
    { code: 'ES', name: 'Spain' },
    { code: 'NL', name: 'Netherlands' },
    { code: 'SE', name: 'Sweden' },
    { code: 'CH', name: 'Switzerland' },
    { code: 'IE', name: 'Ireland' },
    { code: 'PL', name: 'Poland' },
    { code: 'CZ', name: 'Czech Republic' },
    { code: 'HU', name: 'Hungary' },
    { code: 'RO', name: 'Romania' },
    { code: 'BG', name: 'Bulgaria' },
    { code: 'HR', name: 'Croatia' },
    { code: 'DK', name: 'Denmark' },
    { code: 'NO', name: 'Norway' },
    { code: 'FI', name: 'Finland' },
    { code: 'AT', name: 'Austria' },
    { code: 'BE', name: 'Belgium' },
    { code: 'PT', name: 'Portugal' },
    
    // Asia Pacific (14)
    { code: 'JP', name: 'Japan' },
    { code: 'SG', name: 'Singapore' },
    { code: 'HK', name: 'Hong Kong' },
    { code: 'AU', name: 'Australia' },
    { code: 'CN', name: 'China' },
    { code: 'IN', name: 'India' },
    { code: 'KR', name: 'South Korea' },
    { code: 'MY', name: 'Malaysia' },
    { code: 'TH', name: 'Thailand' },
    { code: 'PH', name: 'Philippines' },
    { code: 'ID', name: 'Indonesia' },
    { code: 'VN', name: 'Vietnam' },
    { code: 'TW', name: 'Taiwan' },
    { code: 'NZ', name: 'New Zealand' },
    
    // Middle East & Africa (8)
    { code: 'AE', name: 'United Arab Emirates' },
    { code: 'SA', name: 'Saudi Arabia' },
    { code: 'QA', name: 'Qatar' },
    { code: 'IL', name: 'Israel' },
    { code: 'ZA', name: 'South Africa' },
    { code: 'NG', name: 'Nigeria' },
    { code: 'KE', name: 'Kenya' },
    { code: 'EG', name: 'Egypt' },
    
    // South America (5)
    { code: 'BR', name: 'Brazil' },
    { code: 'AR', name: 'Argentina' },
    { code: 'CL', name: 'Chile' },
    { code: 'CO', name: 'Colombia' },
    { code: 'PE', name: 'Peru' }
  ];

  console.log('GOSRT Countries Array:', countries.map(c => `${c.name} (${c.code})`));
  console.log('Total countries:', countries.length);

  const [pricingInput, setPricingInput] = useState<PricingInput>({
    edition: 'Enterprise',
    countries: [{ iso: 'US', pack: 'Full' }],
    addons: ['AML', 'PolicyAI'],
    usage: {
      extra_api_calls: 500000,
      extra_agent_minutes: 10000,
      extra_filings: 2000,
      extra_storage_tb_hot: 2,
      extra_storage_tb_cold: 10,
      extra_connectors: 3
    },
    deployment: 'Dedicated',
    support: 'Premium',
    term: 2
  });

  const [pricingResult, setPricingResult] = useState<PricingResult | null>(null);
  const [newCountryCode, setNewCountryCode] = useState<string>('');
  const [newCountryPack, setNewCountryPack] = useState<CountryPack['pack']>('Core');

  useEffect(() => {
    calculatePricing();
  }, [pricingInput]);

  const calculatePricing = () => {
    const result = PricingEngine.calculate(pricingInput);
    setPricingResult(result);
  };

  const updateEdition = (edition: PricingInput['edition']) => {
    setPricingInput(prev => ({ ...prev, edition }));
  };

  const updateDeployment = (deployment: PricingInput['deployment']) => {
    setPricingInput(prev => ({ ...prev, deployment }));
  };

  const updateSupport = (support: PricingInput['support']) => {
    setPricingInput(prev => ({ ...prev, support }));
  };

  const updateTerm = (term: number) => {
    setPricingInput(prev => ({ ...prev, term }));
  };

  const addCountry = () => {
    if (newCountryCode && !pricingInput.countries.some(c => c.iso === newCountryCode)) {
      setPricingInput(prev => ({
        ...prev,
        countries: [...prev.countries, { iso: newCountryCode, pack: newCountryPack }]
      }));
      // Reset the selection
      setNewCountryCode('');
      setNewCountryPack('Core');
    }
  };

  const handleCountryPackChange = (value: string) => {
    setNewCountryPack(value as CountryPack['pack']);
  };

  const updateCountry = (index: number, field: keyof CountryPack, value: string) => {
    // If updating the primary country's ISO code, ensure it's not already in the list
    if (field === 'iso' && index === 0) {
      const isDuplicate = pricingInput.countries.some((c, i) => i !== index && c.iso === value);
      if (isDuplicate) {
        return; // Prevent duplicate countries
      }
    }
    
    setPricingInput(prev => ({
      ...prev,
      countries: prev.countries.map((country, i) => 
        i === index ? { ...country, [field]: value } : country
      )
    }));
  };

  const removeCountry = (index: number) => {
    setPricingInput(prev => ({
      ...prev,
      countries: prev.countries.filter((_, i) => i !== index)
    }));
  };

  const toggleAddon = (addon: PricingInput['addons'][number]) => {
    setPricingInput(prev => ({
      ...prev,
      addons: prev.addons.includes(addon)
        ? prev.addons.filter(a => a !== addon)
        : [...prev.addons, addon]
    }));
  };

  const updateUsage = (field: keyof PricingInput['usage'], value: number) => {
    setPricingInput(prev => ({
      ...prev,
      usage: { ...prev.usage, [field]: value }
    }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleGenerateQuote = () => {
    // Create a quote object with current pricing configuration
    const quote = {
      configuration: pricingInput,
      result: pricingResult,
      generatedAt: new Date().toISOString(),
      quoteId: `GOSRT-${Date.now()}`
    };
    
    // Log the quote (in a real app, this would save to database or send to API)
    console.log('Generated Quote:', quote);
    
    // Show success message (in a real app, this would use a toast notification)
    alert(`Quote ${quote.quoteId} generated successfully!\n\nAnnual Fee: ${formatCurrency(pricingResult?.totals.Annual_Fee || 0)}\nYear 1 Total: ${formatCurrency(pricingResult?.totals.Year1_Total || 0)}`);
  };

  const handleExportPDF = async () => {
    if (!pricingResult) {
      alert('Please calculate pricing first before exporting to PDF.');
      return;
    }

    try {
      // Dynamically import jsPDF to avoid server-side issues
      const jsPDF = (await import('jspdf')).default;
      
      // Create new PDF document
      const doc = new jsPDF();
      
      // Set up fonts and styling
      doc.setFontSize(20);
      doc.setTextColor(0, 51, 102); // Dark blue color
      
      // Header
      doc.text('GOSRT AI Platform Quote', 20, 30);
      
      // Quote ID and Date
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      const quoteId = `GOSRT-${Date.now()}`;
      doc.text(`Quote ID: ${quoteId}`, 20, 45);
      doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 55);
      
      // Configuration Summary
      doc.setFontSize(14);
      doc.setTextColor(0, 51, 102);
      doc.text('Configuration Summary', 20, 75);
      
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      let yPosition = 85;
      
      // Base Edition
      doc.text(`Edition: ${pricingInput.edition}`, 20, yPosition);
      yPosition += 10;
      
      // Countries
      doc.text('Countries:', 20, yPosition);
      yPosition += 8;
      pricingInput.countries.forEach((country) => {
        doc.text(`  - ${country.iso} (${country.pack} Pack)`, 25, yPosition);
        yPosition += 8;
      });
      
      // Add-ons
      if (pricingInput.addons.length > 0) {
        doc.text('Add-ons:', 20, yPosition);
        yPosition += 8;
        pricingInput.addons.forEach((addon) => {
          doc.text(`  - ${addon}`, 25, yPosition);
          yPosition += 8;
        });
      }
      
      // Deployment and Support
      doc.text(`Deployment: ${pricingInput.deployment}`, 20, yPosition);
      yPosition += 10;
      doc.text(`Support: ${pricingInput.support}`, 20, yPosition);
      yPosition += 10;
      doc.text(`Term: ${pricingInput.term} year${pricingInput.term > 1 ? 's' : ''}`, 20, yPosition);
      yPosition += 20;
      
      // Pricing Breakdown
      doc.setFontSize(14);
      doc.setTextColor(0, 51, 102);
      doc.text('Pricing Breakdown', 20, yPosition);
      yPosition += 15;
      
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      
      // Line items
      Object.entries(pricingResult.line_items).forEach(([key, value]) => {
        const label = key.replace(/_/g, ' ');
        const amount = formatCurrency(Math.abs(value));
        const sign = value < 0 ? '-' : '';
        
        doc.text(`${label}: ${sign}${amount}`, 20, yPosition);
        yPosition += 8;
      });
      
      yPosition += 10;
      
      // Totals
      doc.setFontSize(12);
      doc.setTextColor(0, 51, 102);
      doc.text(`Annual Fee: ${formatCurrency(pricingResult.totals.Annual_Fee)}`, 20, yPosition);
      yPosition += 10;
      doc.text(`One-time Setup Fee: ${formatCurrency(pricingResult.totals.OneTime_Setup)}`, 20, yPosition);
      yPosition += 10;
      doc.setFontSize(14);
      doc.text(`Year 1 Total: ${formatCurrency(pricingResult.totals.Year1_Total)}`, 20, yPosition);
      yPosition += 15;
      doc.setFontSize(12);
      doc.text(`Renewal Total: ${formatCurrency(pricingResult.totals.Renewal_Total)}`, 20, yPosition);
      
      // Footer
      yPosition += 30;
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text('This quote is valid for 30 days from the date of issue.', 20, yPosition);
      yPosition += 8;
      doc.text('For questions or to proceed with this configuration, please contact your sales representative.', 20, yPosition);
      
      // Save the PDF
      doc.save(`GOSRT-Quote-${quoteId}.pdf`);
      
      // Show success message
      alert(`PDF quote exported successfully!\n\nFile saved as: GOSRT-Quote-${quoteId}.pdf`);
      
    } catch (error) {
      console.error('PDF export failed:', error);
      alert('PDF export failed. Please try again or contact support if the issue persists.');
    }
  };

  const handleContactSales = () => {
    if (!pricingResult) {
      alert('Please calculate pricing first before contacting sales.');
      return;
    }

    // Create email body with configuration details
    const quoteId = `GOSRT-${Date.now()}`;
    const subject = encodeURIComponent(`GOSRT AI Platform Quote Inquiry - ${quoteId}`);
    
    let emailBody = `Hello GOSRT Sales Team,\n\n`;
    emailBody += `I'm interested in the following GOSRT AI Platform configuration:\n\n`;
    emailBody += `Configuration Details:\n`;
    emailBody += `-------------------\n`;
    emailBody += `Edition: ${pricingInput.edition}\n`;
    emailBody += `Countries: ${pricingInput.countries.map(c => `${c.iso} (${c.pack})`).join(', ')}\n`;
    emailBody += `Add-ons: ${pricingInput.addons.join(', ') || 'None'}\n`;
    emailBody += `Deployment: ${pricingInput.deployment}\n`;
    emailBody += `Support: ${pricingInput.support}\n`;
    emailBody += `Term: ${pricingInput.term} year${pricingInput.term > 1 ? 's' : ''}\n\n`;
    emailBody += `Pricing Summary:\n`;
    emailBody += `----------------\n`;
    emailBody += `Annual Fee: ${formatCurrency(pricingResult.totals.Annual_Fee)}\n`;
    emailBody += `One-time Setup Fee: ${formatCurrency(pricingResult.totals.OneTime_Setup)}\n`;
    emailBody += `Year 1 Total: ${formatCurrency(pricingResult.totals.Year1_Total)}\n`;
    emailBody += `Renewal Total: ${formatCurrency(pricingResult.totals.Renewal_Total)}\n\n`;
    emailBody += `Please contact me to discuss this quote and next steps.\n\n`;
    emailBody += `Thank you.`;

    const body = encodeURIComponent(emailBody);
    
    // Open email client with pre-filled information
    window.location.href = `mailto:sales@gosrt.ai?subject=${subject}&body=${body}`;
  };

  const editions = PricingEngine.getEditions();
  const countryPacks = PricingEngine.getCountryPacks();
  const addons = PricingEngine.getAddons();
  const deployments = PricingEngine.getDeploymentModels();
  const supportLevels = PricingEngine.getSupportLevels();

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">GOSRT AI Platform Pricing Calculator</h1>
        <p className="text-xl text-muted-foreground">
          Configure your ideal GOSRT deployment and get instant pricing
        </p>
      </div>

      <Tabs defaultValue="calculator" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="calculator">Pricing Calculator</TabsTrigger>
          <TabsTrigger value="breakdown">Cost Breakdown</TabsTrigger>
        </TabsList>

        <TabsContent value="calculator" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Configuration Panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Edition Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Base Edition
                  </CardTitle>
                  <CardDescription>
                    Choose your subscription tier
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Select value={pricingInput.edition} onValueChange={updateEdition}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {editions.map((edition) => (
                        <SelectItem key={edition.value} value={edition.value}>
                          <div className="flex flex-col">
                            <span className="font-medium">{edition.label}</span>
                            <span className="text-sm text-muted-foreground">{edition.description}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Country Packs */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Country Packs
                  </CardTitle>
                  <CardDescription>
                    Add regulatory coverage for specific countries from our 51 supported jurisdictions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Primary Country Selection */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium">Primary Country</h4>
                    <div className="flex gap-3">
                      <Select 
                        value={pricingInput.countries[0]?.iso || 'US'} 
                        onValueChange={(value) => updateCountry(0, 'iso', value)}
                      >
                        <SelectTrigger className="flex-1">
                          <SelectValue placeholder="Select primary country..." />
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              {country.name} ({country.code})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      
                      <Select 
                        value={pricingInput.countries[0]?.pack || 'Full'} 
                        onValueChange={(value) => updateCountry(0, 'pack', value)}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {countryPacks.map((pack) => (
                            <SelectItem key={pack.value} value={pack.value}>
                              {pack.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Additional Countries */}
                  {pricingInput.countries.length > 1 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium">Additional Countries</h4>
                      {pricingInput.countries.slice(1).map((country, index) => {
                        const countryInfo = countries.find(c => c.code === country.iso);
                        const actualIndex = index + 1; // Adjust for slice offset
                        return (
                          <div key={actualIndex} className="flex items-center justify-between p-3 border rounded-lg bg-gray-50">
                            <div className="flex items-center gap-3">
                              <div className="font-medium">
                                {countryInfo ? countryInfo.name : country.iso}
                              </div>
                              <Badge variant="outline">
                                {country.iso}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <Select 
                                value={country.pack} 
                                onValueChange={(value) => updateCountry(actualIndex, 'pack', value)}
                              >
                                <SelectTrigger className="w-32">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {countryPacks.map((pack) => (
                                    <SelectItem key={pack.value} value={pack.value}>
                                      {pack.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => removeCountry(actualIndex)}
                                disabled={pricingInput.countries.length === 1}
                              >
                                Remove
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  
                  {/* Add new country section */}
                  <div className="border-t pt-4">
                    <h4 className="text-sm font-medium mb-3">Add New Country</h4>
                    <div className="flex gap-3">
                      <Select value={newCountryCode} onValueChange={setNewCountryCode}>
                        <SelectTrigger className="flex-1">
                          <SelectValue placeholder="Select a country..." />
                        </SelectTrigger>
                        <SelectContent>
                          {(() => {
                            const availableCountries = countries
                              .filter(country => !pricingInput.countries.some(c => c.iso === country.code));
                            return availableCountries.map((country) => (
                              <SelectItem key={country.code} value={country.code}>
                                {country.name} ({country.code})
                              </SelectItem>
                            ));
                          })()}
                        </SelectContent>
                      </Select>
                      
                      <Select value={newCountryPack} onValueChange={handleCountryPackChange}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {countryPacks.map((pack) => (
                            <SelectItem key={pack.value} value={pack.value}>
                              {pack.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      
                      <Button 
                        onClick={addCountry}
                        disabled={!newCountryCode}
                        size="sm"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Add-ons */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Add-Ons
                  </CardTitle>
                  <CardDescription>
                    Enhance your platform with additional capabilities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addons.map((addon) => (
                      <div key={addon.value} className="flex items-start space-x-3">
                        <Checkbox
                          id={addon.value}
                          checked={pricingInput.addons.includes(addon.value as any)}
                          onCheckedChange={() => toggleAddon(addon.value as any)}
                        />
                        <div className="flex-1">
                          <Label htmlFor={addon.value} className="font-medium cursor-pointer">
                            {addon.label}
                          </Label>
                          <p className="text-sm text-muted-foreground">{addon.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Usage */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Usage Overages
                  </CardTitle>
                  <CardDescription>
                    Expected usage beyond included quotas
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="api_calls">Extra API Calls</Label>
                      <Input
                        id="api_calls"
                        type="number"
                        value={pricingInput.usage.extra_api_calls}
                        onChange={(e) => updateUsage('extra_api_calls', parseInt(e.target.value) || 0)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">$2 per 1k calls</p>
                    </div>
                    <div>
                      <Label htmlFor="agent_minutes">Extra Agent Minutes</Label>
                      <Input
                        id="agent_minutes"
                        type="number"
                        value={pricingInput.usage.extra_agent_minutes}
                        onChange={(e) => updateUsage('extra_agent_minutes', parseInt(e.target.value) || 0)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">$150 per 1k minutes</p>
                    </div>
                    <div>
                      <Label htmlFor="filings">Extra Filings</Label>
                      <Input
                        id="filings"
                        type="number"
                        value={pricingInput.usage.extra_filings}
                        onChange={(e) => updateUsage('extra_filings', parseInt(e.target.value) || 0)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">$0.60-$2.00 each</p>
                    </div>
                    <div>
                      <Label htmlFor="storage_hot">Extra Hot Storage (TB)</Label>
                      <Input
                        id="storage_hot"
                        type="number"
                        value={pricingInput.usage.extra_storage_tb_hot}
                        onChange={(e) => updateUsage('extra_storage_tb_hot', parseInt(e.target.value) || 0)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">$60/TB-month</p>
                    </div>
                    <div>
                      <Label htmlFor="storage_cold">Extra Cold Storage (TB)</Label>
                      <Input
                        id="storage_cold"
                        type="number"
                        value={pricingInput.usage.extra_storage_tb_cold}
                        onChange={(e) => updateUsage('extra_storage_tb_cold', parseInt(e.target.value) || 0)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">$12/TB-month</p>
                    </div>
                    <div>
                      <Label htmlFor="connectors">Extra Connectors</Label>
                      <Input
                        id="connectors"
                        type="number"
                        value={pricingInput.usage.extra_connectors}
                        onChange={(e) => updateUsage('extra_connectors', parseInt(e.target.value) || 0)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">$600 standard / $3k premium</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Deployment & Support */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Server className="h-5 w-5" />
                      Deployment Model
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Select value={pricingInput.deployment} onValueChange={updateDeployment}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {deployments.map((deployment) => (
                          <SelectItem key={deployment.value} value={deployment.value}>
                            <div className="flex flex-col">
                              <span className="font-medium">{deployment.label}</span>
                              <span className="text-sm text-muted-foreground">{deployment.description}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Headphones className="h-5 w-5" />
                      Support Level
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Select value={pricingInput.support} onValueChange={updateSupport}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {supportLevels.map((support) => (
                          <SelectItem key={support.value} value={support.value}>
                            <div className="flex flex-col">
                              <span className="font-medium">{support.label}</span>
                              <span className="text-sm text-muted-foreground">{support.uplift}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>
              </div>

              {/* Contract Term */}
              <Card>
                <CardHeader>
                  <CardTitle>Contract Term</CardTitle>
                  <CardDescription>
                    Longer terms qualify for additional discounts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    {[1, 2, 3].map((year) => (
                      <Button
                        key={year}
                        variant={pricingInput.term === year ? 'default' : 'outline'}
                        onClick={() => updateTerm(year)}
                        className="flex-1"
                      >
                        {year} Year{year > 1 ? 's' : ''}
                        {year > 1 && (
                          <Badge variant="secondary" className="ml-2">
                            -{year === 2 ? '8%' : '12%'}
                          </Badge>
                        )}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Pricing Summary */}
            <div className="space-y-6">
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Pricing Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {pricingResult && (
                    <>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Annual Fee</span>
                          <span className="font-medium">{formatCurrency(pricingResult.totals.Annual_Fee)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>One-time Setup</span>
                          <span className="font-medium">{formatCurrency(pricingResult.totals.OneTime_Setup)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between text-lg font-bold">
                          <span>Year 1 Total</span>
                          <span>{formatCurrency(pricingResult.totals.Year1_Total)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Renewal Total</span>
                          <span>{formatCurrency(pricingResult.totals.Renewal_Total)}</span>
                        </div>
                      </div>

                      <Alert>
                        <Info className="h-4 w-4" />
                        <AlertDescription>
                          Multi-country discount applied: {pricingInput.countries.length >= 5 ? '10%' : 'Not applicable (5+ countries required)'}
                        </AlertDescription>
                      </Alert>

                      <Button className="w-full" size="lg" onClick={handleGenerateQuote}>
                        Generate Quote
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full" onClick={calculatePricing}>
                    Recalculate
                  </Button>
                  <Button variant="outline" className="w-full" onClick={handleExportPDF}>
                    Export to PDF
                  </Button>
                  <Button variant="outline" className="w-full" onClick={handleContactSales}>
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="breakdown" className="space-y-6">
          {pricingResult && (
            <Card>
              <CardHeader>
                <CardTitle>Detailed Cost Breakdown</CardTitle>
                <CardDescription>
                  Line-by-line pricing analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(pricingResult.line_items).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center">
                      <span className="font-medium">{key.replace(/_/g, ' ')}</span>
                      <div className="flex items-center gap-2">
                        <span className={value < 0 ? 'text-green-600' : ''}>
                          {formatCurrency(Math.abs(value))}
                        </span>
                        {key === 'Discounts' && value < 0 && (
                          <Badge variant="secondary">Savings</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                  <Separator />
                  <div className="space-y-2 pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Annual Fee</span>
                      <span>{formatCurrency(pricingResult.totals.Annual_Fee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>One-time Setup Fee</span>
                      <span>{formatCurrency(pricingResult.totals.OneTime_Setup)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-xl font-bold">
                      <span>Year 1 Total</span>
                      <span>{formatCurrency(pricingResult.totals.Year1_Total)}</span>
                    </div>
                    <div className="flex justify-between text-lg text-muted-foreground">
                      <span>Renewal Total</span>
                      <span>{formatCurrency(pricingResult.totals.Renewal_Total)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}