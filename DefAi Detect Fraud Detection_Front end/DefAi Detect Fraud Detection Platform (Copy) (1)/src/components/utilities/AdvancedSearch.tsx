import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Checkbox } from '../ui/checkbox';
import { 
  Search, 
  Filter,
  Download,
  Eye,
  FileText,
  User,
  Smartphone,
  AlertTriangle,
  Clock
} from 'lucide-react';

interface AdvancedSearchProps {
  navigate: (screen: string, data?: any) => void;
}

export function AdvancedSearch({ navigate }: AdvancedSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const searchResults = {
    customers: [
      {
        id: 'CUS-789123',
        name: 'أحمد محمد الأحمد',
        email: 'ahmed.alahmed@email.com',
        phone: '+966 55 123 4567',
        status: 'active',
        riskLevel: 'low',
        lastActivity: '2024-01-20 14:30:25'
      },
      {
        id: 'CUS-456789',
        name: 'Fatima Al-Zahra',
        email: 'fatima.alzahra@email.com',
        phone: '+966 50 987 6543',
        status: 'active',
        riskLevel: 'medium',
        lastActivity: '2024-01-20 10:15:30'
      }
    ],
    alerts: [
      {
        id: 'ALT-2024-001',
        customerName: 'أحمد محمد الأحمد',
        scenario: 'Velocity Check',
        priority: 'high',
        riskScore: 94,
        status: 'open',
        createdAt: '2024-01-20 14:30:25'
      },
      {
        id: 'ALT-2024-002',
        customerName: 'Fatima Al-Zahra',
        scenario: 'Geolocation Anomaly',
        priority: 'medium',
        riskScore: 67,
        status: 'investigating',
        createdAt: '2024-01-20 14:25:10'
      }
    ],
    cases: [
      {
        id: 'CASE-2024-001',
        title: 'Suspicious Wire Transfer Investigation',
        customerName: 'أحمد محمد الأحمد',
        status: 'investigating',
        priority: 'high',
        assignedTo: 'Ahmed Al-Rashid',
        createdAt: '2024-01-20 14:30:25'
      }
    ],
    transactions: [
      {
        id: 'TXN-789456123',
        amount: 'SAR 75,000',
        type: 'Wire Transfer',
        customerName: 'أحمد محمد الأحمد',
        status: 'completed',
        timestamp: '2024-01-20 14:30:25',
        riskFlags: ['High Amount', 'Cross-border']
      },
      {
        id: 'TXN-456123789',
        amount: 'SAR 25,000',
        type: 'ATM Withdrawal',
        customerName: 'Fatima Al-Zahra',
        status: 'completed',
        timestamp: '2024-01-20 14:25:10',
        riskFlags: ['New Location']
      }
    ]
  };

  const filters = [
    { id: 'date_range', label: 'Date Range', type: 'daterange' },
    { id: 'amount_range', label: 'Amount Range', type: 'range' },
    { id: 'risk_level', label: 'Risk Level', type: 'select' },
    { id: 'status', label: 'Status', type: 'select' },
    { id: 'priority', label: 'Priority', type: 'select' },
    { id: 'assigned_to', label: 'Assigned To', type: 'select' }
  ];

  const getStatusBadge = (status: string) => {
    const config = {
      active: { variant: 'success' as const, label: 'Active' },
      inactive: { variant: 'outline' as const, label: 'Inactive' },
      open: { variant: 'default' as const, label: 'Open' },
      investigating: { variant: 'secondary' as const, label: 'Investigating' },
      completed: { variant: 'success' as const, label: 'Completed' },
      closed: { variant: 'outline' as const, label: 'Closed' }
    };
    
    const { variant, label } = config[status as keyof typeof config];
    return <Badge variant={variant}>{label}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const config = {
      high: { variant: 'destructive' as const, label: 'High' },
      medium: { variant: 'secondary' as const, label: 'Medium' },
      low: { variant: 'outline' as const, label: 'Low' }
    };
    
    const { variant, label } = config[priority as keyof typeof config];
    return <Badge variant={variant}>{label}</Badge>;
  };

  const getRiskBadge = (risk: string) => {
    const config = {
      low: { variant: 'success' as const, label: 'Low Risk' },
      medium: { variant: 'secondary' as const, label: 'Medium Risk' },
      high: { variant: 'destructive' as const, label: 'High Risk' }
    };
    
    const { variant, label } = config[risk as keyof typeof config];
    return <Badge variant={variant}>{label}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Advanced Search</h1>
          <p className="text-muted-foreground">Search across all entities and data types</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export Results
        </Button>
      </div>

      {/* Search Interface */}
      <Card>
        <CardHeader>
          <CardTitle>Global Search</CardTitle>
          <CardDescription>Search customers, alerts, cases, transactions, and more</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search across all data..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2">
              <Label className="text-sm font-medium">Quick Filters:</Label>
              {filters.map((filter) => (
                <Checkbox
                  key={filter.id}
                  checked={selectedFilters.includes(filter.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedFilters([...selectedFilters, filter.id]);
                    } else {
                      setSelectedFilters(selectedFilters.filter(id => id !== filter.id));
                    }
                  }}
                  className="mr-1"
                />
              ))}
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Advanced Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      <Tabs defaultValue="customers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="customers">
            <User className="h-4 w-4 mr-2" />
            Customers ({searchResults.customers.length})
          </TabsTrigger>
          <TabsTrigger value="alerts">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Alerts ({searchResults.alerts.length})
          </TabsTrigger>
          <TabsTrigger value="cases">
            <FileText className="h-4 w-4 mr-2" />
            Cases ({searchResults.cases.length})
          </TabsTrigger>
          <TabsTrigger value="transactions">
            <Smartphone className="h-4 w-4 mr-2" />
            Transactions ({searchResults.transactions.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="customers">
          <Card>
            <CardHeader>
              <CardTitle>Customer Results</CardTitle>
              <CardDescription>Found {searchResults.customers.length} matching customers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {searchResults.customers.map((customer) => (
                  <div key={customer.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{customer.name}</span>
                        {getStatusBadge(customer.status)}
                        {getRiskBadge(customer.riskLevel)}
                      </div>
                      <p className="text-sm text-muted-foreground">{customer.id}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{customer.email}</span>
                        <span>{customer.phone}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Last activity: {new Date(customer.lastActivity).toLocaleString()}
                      </p>
                      <Button variant="ghost" size="sm" className="mt-1">
                        <Eye className="h-4 w-4 mr-1" />
                        View Profile
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle>Alert Results</CardTitle>
              <CardDescription>Found {searchResults.alerts.length} matching alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {searchResults.alerts.map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{alert.id}</span>
                        {getPriorityBadge(alert.priority)}
                        {getStatusBadge(alert.status)}
                      </div>
                      <p className="text-sm">{alert.customerName}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{alert.scenario}</span>
                        <span>Risk Score: {alert.riskScore}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Created: {new Date(alert.createdAt).toLocaleString()}
                      </p>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="mt-1"
                        onClick={() => navigate('alert-detail', { alert })}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Alert
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cases">
          <Card>
            <CardHeader>
              <CardTitle>Case Results</CardTitle>
              <CardDescription>Found {searchResults.cases.length} matching cases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {searchResults.cases.map((caseItem) => (
                  <div key={caseItem.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{caseItem.id}</span>
                        {getPriorityBadge(caseItem.priority)}
                        {getStatusBadge(caseItem.status)}
                      </div>
                      <p className="text-sm">{caseItem.title}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{caseItem.customerName}</span>
                        <span>Assigned to: {caseItem.assignedTo}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Created: {new Date(caseItem.createdAt).toLocaleString()}
                      </p>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="mt-1"
                        onClick={() => navigate('case-detail', { case: caseItem })}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Case
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Results</CardTitle>
              <CardDescription>Found {searchResults.transactions.length} matching transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {searchResults.transactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{transaction.id}</span>
                        {getStatusBadge(transaction.status)}
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold">{transaction.amount}</span>
                        <span className="text-sm text-muted-foreground">{transaction.type}</span>
                      </div>
                      <p className="text-sm">{transaction.customerName}</p>
                      <div className="flex gap-1">
                        {transaction.riskFlags.map((flag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {flag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        <Clock className="h-3 w-3 inline mr-1" />
                        {new Date(transaction.timestamp).toLocaleString()}
                      </p>
                      <Button variant="ghost" size="sm" className="mt-1">
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}