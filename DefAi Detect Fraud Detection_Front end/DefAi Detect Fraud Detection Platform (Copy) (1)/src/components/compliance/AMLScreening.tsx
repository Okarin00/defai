import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Search, 
  Shield, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Download
} from 'lucide-react';

interface AMLScreeningProps {
  navigate: (screen: string, data?: any) => void;
}

export function AMLScreening({ navigate }: AMLScreeningProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('name');
  const [decision, setDecision] = useState('');
  const [rationale, setRationale] = useState('');

  const searchResults = [
    {
      id: 1,
      name: 'Ahmed Mohammed Al-Ahmad',
      aliases: ['Ahmad M. Alahmed', 'A. M. Al-Ahmad'],
      matchScore: 95,
      listName: 'OFAC SDN List',
      category: 'Sanctions',
      dateAdded: '2023-06-15',
      description: 'Individual associated with terrorist financing activities',
      status: 'active'
    },
    {
      id: 2,
      name: 'Ahmed Mohammad Al-Ahmed',
      aliases: ['Ahmed M. Ahmed'],
      matchScore: 78,
      listName: 'EU Sanctions List',
      category: 'Sanctions',
      dateAdded: '2023-08-22',
      description: 'Person under financial sanctions',
      status: 'active'
    },
    {
      id: 3,
      name: 'Ahmad Mohammed Ahmed',
      aliases: [],
      matchScore: 65,
      listName: 'PEP Database',
      category: 'PEP',
      dateAdded: '2022-12-10',
      description: 'Former government official',
      status: 'inactive'
    }
  ];

  const recentScreenings = [
    {
      id: 'SCR-001',
      customerName: 'أحمد محمد الأحمد',
      customerId: 'CUS-789123',
      screeningDate: '2024-01-20 14:30:25',
      status: 'clear',
      matches: 0,
      reviewer: 'Sarah Johnson',
      decision: 'Clear'
    },
    {
      id: 'SCR-002',
      customerName: 'Fatima Al-Zahra',
      customerId: 'CUS-456789',
      screeningDate: '2024-01-20 10:15:30',
      status: 'review',
      matches: 2,
      reviewer: 'Ahmed Al-Rashid',
      decision: 'Pending Review'
    },
    {
      id: 'SCR-003',
      customerName: 'Omar bin Khalid',
      customerId: 'CUS-123456',
      screeningDate: '2024-01-19 16:45:20',
      status: 'hit',
      matches: 1,
      reviewer: 'Mohammed Hassan',
      decision: 'True Hit'
    }
  ];

  const getStatusBadge = (status: string) => {
    const config = {
      clear: { variant: 'success' as const, label: 'Clear', icon: CheckCircle },
      review: { variant: 'secondary' as const, label: 'Under Review', icon: Clock },
      hit: { variant: 'destructive' as const, label: 'Hit', icon: AlertTriangle },
      false_positive: { variant: 'outline' as const, label: 'False Positive', icon: XCircle }
    };
    
    const { variant, label, icon: Icon } = config[status as keyof typeof config];
    return (
      <Badge variant={variant} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {label}
      </Badge>
    );
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-destructive';
    if (score >= 70) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">AML Screening</h1>
          <p className="text-muted-foreground">Anti-Money Laundering compliance screening</p>
        </div>
        <Button>
          <Shield className="h-4 w-4 mr-2" />
          New Screening
        </Button>
      </div>

      <Tabs defaultValue="search" className="space-y-4">
        <TabsList>
          <TabsTrigger value="search">Name Screening</TabsTrigger>
          <TabsTrigger value="results">Recent Screenings</TabsTrigger>
          <TabsTrigger value="watchlists">Watchlist Management</TabsTrigger>
        </TabsList>

        <TabsContent value="search">
          <div className="space-y-6">
            {/* Search Interface */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Screening</CardTitle>
                <CardDescription>Search against sanctions lists and PEP databases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Search Type</Label>
                      <Select value={searchType} onValueChange={setSearchType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="name">Full Name</SelectItem>
                          <SelectItem value="alias">Alias/AKA</SelectItem>
                          <SelectItem value="passport">Passport Number</SelectItem>
                          <SelectItem value="id">National ID</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Search Term</Label>
                      <Input
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Enter name or identifier..."
                      />
                    </div>
                    
                    <div className="flex items-end">
                      <Button className="w-full">
                        <Search className="h-4 w-4 mr-2" />
                        Screen Customer
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Screening Results</CardTitle>
                  <CardDescription>{searchResults.length} potential matches found</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {searchResults.map((result) => (
                      <div key={result.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-medium">{result.name}</h4>
                            {result.aliases.length > 0 && (
                              <p className="text-sm text-muted-foreground">
                                Also known as: {result.aliases.join(', ')}
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className={`font-bold ${getMatchScoreColor(result.matchScore)}`}>
                              {result.matchScore}% match
                            </p>
                            <Badge variant="outline">{result.category}</Badge>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <p className="text-sm text-muted-foreground">Source List</p>
                            <p className="font-medium">{result.listName}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Date Added</p>
                            <p className="font-medium">{result.dateAdded}</p>
                          </div>
                        </div>
                        
                        <p className="text-sm mb-4">{result.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <Badge 
                            variant={result.status === 'active' ? 'destructive' : 'outline'}
                          >
                            {result.status === 'active' ? 'Active' : 'Inactive'}
                          </Badge>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                            <Button size="sm">
                              Make Decision
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Decision Capture */}
            {searchResults.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Screening Decision</CardTitle>
                  <CardDescription>Document your screening decision and rationale</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Decision</Label>
                        <Select value={decision} onValueChange={setDecision}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select decision" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="clear">Clear - No match</SelectItem>
                            <SelectItem value="false_positive">False Positive</SelectItem>
                            <SelectItem value="hit">True Hit</SelectItem>
                            <SelectItem value="escalate">Escalate for Review</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Risk Level</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select risk level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="critical">Critical</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Rationale</Label>
                      <Textarea
                        value={rationale}
                        onChange={(e) => setRationale(e.target.value)}
                        placeholder="Document your decision rationale..."
                        rows={4}
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <Button>
                        <FileText className="h-4 w-4 mr-2" />
                        Submit Decision
                      </Button>
                      <Button variant="outline">
                        Create Case
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="results">
          <Card>
            <CardHeader>
              <CardTitle>Recent Screenings</CardTitle>
              <CardDescription>Historical screening results and decisions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentScreenings.map((screening) => (
                  <div key={screening.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{screening.id}</span>
                        {getStatusBadge(screening.status)}
                      </div>
                      <p className="text-sm">{screening.customerName}</p>
                      <p className="text-xs text-muted-foreground">
                        {screening.customerId} • {screening.matches} match(es) • 
                        Reviewed by {screening.reviewer}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{screening.decision}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(screening.screeningDate).toLocaleString()}
                      </p>
                      <Button variant="ghost" size="sm" className="mt-1">
                        <Download className="h-4 w-4 mr-1" />
                        Report
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="watchlists">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Watchlists</CardTitle>
                <CardDescription>Currently monitored sanctions and PEP lists</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">OFAC SDN List</p>
                      <p className="text-sm text-muted-foreground">12,456 entries • Updated daily</p>
                    </div>
                    <Badge variant="success">Active</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">EU Sanctions List</p>
                      <p className="text-sm text-muted-foreground">8,234 entries • Updated weekly</p>
                    </div>
                    <Badge variant="success">Active</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">World-Check PEP</p>
                      <p className="text-sm text-muted-foreground">2.8M entries • Updated daily</p>
                    </div>
                    <Badge variant="success">Active</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">UN Sanctions List</p>
                      <p className="text-sm text-muted-foreground">1,567 entries • Updated monthly</p>
                    </div>
                    <Badge variant="outline">Pending Update</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Screening Statistics</CardTitle>
                <CardDescription>Monthly screening performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold">1,247</p>
                      <p className="text-sm text-muted-foreground">Total Screenings</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-destructive">23</p>
                      <p className="text-sm text-muted-foreground">True Hits</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-warning">156</p>
                      <p className="text-sm text-muted-foreground">False Positives</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-success">98.5%</p>
                      <p className="text-sm text-muted-foreground">Accuracy Rate</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}