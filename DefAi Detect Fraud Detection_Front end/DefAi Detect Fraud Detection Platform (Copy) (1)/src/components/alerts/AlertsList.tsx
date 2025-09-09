import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { 
  AlertTriangle, 
  RefreshCw, 
  Filter, 
  Search,
  MoreHorizontal,
  ArrowUpDown
} from 'lucide-react';

interface AlertsListProps {
  navigate: (screen: string, data?: any) => void;
  isRTL: boolean;
  t: (key: string, section?: string) => string;
  formatNumber: (num: number) => string;
  formatCurrency: (amount: number) => string;
  getRiyadhTime?: () => string;
}

export function AlertsList({ navigate, isRTL, t, formatNumber, formatCurrency }: AlertsListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [scenarioFilter, setScenarioFilter] = useState('all');

  // Mock alerts data with Arabic customer names
  const mockAlerts = [
    {
      id: 'ALT-2024-001',
      customer: 'أحمد محمد الأحمد',
      customerId: 'CUS-789123',
      amount: 75000,
      priority: 'High',
      status: 'Open',
      riskScore: 94,
      scenario: 'Velocity Check',
      transactionType: 'Wire Transfer',
      assignedTo: 'Ahmed Al-Rashid',
      created: new Date('2024-01-20T14:30:45'),
      location: 'Riyadh'
    },
    {
      id: 'ALT-2024-002',
      customer: 'فاطمة الزهراء',
      customerId: 'CUS-456789',
      amount: 25000,
      priority: 'Medium',
      status: 'Investigating',
      riskScore: 67,
      scenario: 'Geolocation Anomaly',
      transactionType: 'ATM Withdrawal',
      assignedTo: 'Sarah Johnson',
      created: new Date('2024-01-20T12:25:10'),
      location: 'Jeddah'
    },
    {
      id: 'ALT-2024-003',
      customer: 'عمر بن خالد',
      customerId: 'CUS-123456',
      amount: 150000,
      priority: 'High',
      status: 'Open',
      riskScore: 89,
      scenario: 'Amount Anomaly',
      transactionType: 'Online Payment',
      assignedTo: 'Mohammed Hassan',
      created: new Date('2024-01-20T11:45:20'),
      location: 'Dammam'
    },
    {
      id: 'ALT-2024-004',
      customer: 'ليلى حسان',
      customerId: 'CUS-987654',
      amount: 8500,
      priority: 'Low',
      status: 'Reviewing',
      riskScore: 45,
      scenario: 'Time Pattern',
      transactionType: 'Card Payment',
      assignedTo: 'Lisa Chen',
      created: new Date('2024-01-20T10:15:30'),
      location: 'Makkah'
    },
    {
      id: 'ALT-2024-005',
      customer: 'خالد المنصوري',
      customerId: 'CUS-654321',
      amount: 320000,
      priority: 'High',
      status: 'Escalated',
      riskScore: 96,
      scenario: 'Cross-border Risk',
      transactionType: 'International Wire',
      assignedTo: 'Ahmed Al-Rashid',
      created: new Date('2024-01-20T09:10:15'),
      location: 'Dubai'
    }
  ];

  const getPriorityBadge = (priority: string) => {
    const priorityConfig = {
      'High': { 
        variant: 'destructive' as const, 
        label: t('High', 'statusLabels'),
        className: 'bg-error-500 text-white hover:bg-error-600'
      },
      'Medium': { 
        variant: 'secondary' as const, 
        label: t('Medium', 'statusLabels'),
        className: 'bg-warning-100 text-warning-700 border-warning-200'
      },
      'Low': { 
        variant: 'outline' as const, 
        label: t('Low', 'statusLabels'),
        className: 'bg-saudi-50 text-saudi-700 border-saudi-200'
      }
    };
    
    const config = priorityConfig[priority as keyof typeof priorityConfig];
    return (
      <Badge variant={config.variant} className={`${config.className} ${isRTL ? 'arabic-text' : ''}`}>
        {config.label}
      </Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Open': { 
        label: t('Open', 'statusLabels'),
        className: 'bg-info-100 text-info-700 border-info-200'
      },
      'Investigating': { 
        label: t('Investigating', 'statusLabels'),
        className: 'bg-warning-100 text-warning-700 border-warning-200'
      },
      'Reviewing': { 
        label: t('Reviewing', 'statusLabels'),
        className: 'bg-saudi-100 text-saudi-700 border-saudi-200'
      },
      'Escalated': { 
        label: t('Escalated', 'statusLabels'),
        className: 'bg-error-100 text-error-700 border-error-200'
      },
      'Closed': { 
        label: t('Closed', 'statusLabels'),
        className: 'bg-gray-100 text-gray-600 border-gray-200'
      }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['Open'];
    return (
      <Badge variant="outline" className={`${config.className} ${isRTL ? 'arabic-text' : ''}`}>
        {config.label}
      </Badge>
    );
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${formatNumber(diffInMinutes)} ${t('min ago')}`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${formatNumber(hours)} ${t('hours')} ${t('ago', 'ui') || 'ago'}`;
    } else {
      const days = Math.floor(diffInMinutes / 1440);
      return `${formatNumber(days)} ${t('days')} ${t('ago', 'ui') || 'ago'}`;
    }
  };

  const filteredAlerts = mockAlerts.filter(alert => {
    const matchesSearch = !searchTerm || 
      alert.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.customer.includes(searchTerm) ||
      alert.customerId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || alert.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || alert.priority === priorityFilter;
    const matchesScenario = scenarioFilter === 'all' || alert.scenario === scenarioFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesScenario;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <h1 className={`text-3xl font-bold text-gray-800 mb-2 ${isRTL ? 'arabic-text' : ''}`}>
            {t('Alert Management', 'pageHeaders')}
          </h1>
          <p className={`text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
            {t('Real-time fraud detection alerts', 'pageHeaders')}
          </p>
        </div>
        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Badge variant="outline" className="animate-pulse border-saudi-400 text-saudi-600">
            <div className={`w-2 h-2 bg-saudi-500 rounded-full ${isRTL ? 'ml-2' : 'mr-2'}`}></div>
            <span className={isRTL ? 'arabic-text' : ''}>{t('Live')}</span>
          </Badge>
          <Button variant="outline" size="sm" className="hover:bg-saudi-50">
            <RefreshCw className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{t('Refresh')}</span>
          </Button>
        </div>
      </div>

      {/* Filters Card */}
      <Card className="dashboard-card">
        <CardHeader className="pb-4">
          <CardTitle className={`text-lg ${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
            {t('Filters & Search', 'controls')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className={`absolute top-3 h-4 w-4 text-muted-foreground ${
                isRTL ? 'right-3' : 'left-3'
              }`} />
              <Input
                placeholder={t('Search alerts', 'controls')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`${isRTL ? 'pr-10 pl-4 text-right arabic-text' : 'pl-10 pr-4'} h-12`}
              />
            </div>

            {/* Filter Controls */}
            <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 ${isRTL ? 'rtl' : ''}`}>
              <div className="space-y-2">
                <label className={`text-sm font-medium ${isRTL ? 'arabic-text' : ''}`}>
                  {t('Advanced', 'controls')}
                </label>
                <Button variant="outline" className={`w-full justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className={isRTL ? 'arabic-text' : ''}>{t('Advanced', 'controls')}</span>
                  <Filter className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-2">
                <label className={`text-sm font-medium ${isRTL ? 'arabic-text' : ''}`}>
                  {t('Scenario', 'tableHeaders')}
                </label>
                <Select value={scenarioFilter} onValueChange={setScenarioFilter}>
                  <SelectTrigger className={isRTL ? 'text-right' : ''}>
                    <SelectValue placeholder={t('All Scenarios', 'controls')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('All Scenarios', 'controls')}</SelectItem>
                    <SelectItem value="Velocity Check">{t('Velocity Check', 'scenarios')}</SelectItem>
                    <SelectItem value="Geolocation Anomaly">{t('Geolocation Anomaly', 'scenarios')}</SelectItem>
                    <SelectItem value="Amount Anomaly">{t('Amount Anomaly', 'scenarios')}</SelectItem>
                    <SelectItem value="Time Pattern">{t('Time Pattern', 'scenarios')}</SelectItem>
                    <SelectItem value="Cross-border Risk">{t('Cross-border Risk', 'scenarios')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className={`text-sm font-medium ${isRTL ? 'arabic-text' : ''}`}>
                  {t('Status', 'tableHeaders')}
                </label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className={isRTL ? 'text-right' : ''}>
                    <SelectValue placeholder={t('All Statuses', 'controls')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('All Statuses', 'controls')}</SelectItem>
                    <SelectItem value="Open">{t('Open', 'statusLabels')}</SelectItem>
                    <SelectItem value="Investigating">{t('Investigating', 'statusLabels')}</SelectItem>
                    <SelectItem value="Reviewing">{t('Reviewing', 'statusLabels')}</SelectItem>
                    <SelectItem value="Escalated">{t('Escalated', 'statusLabels')}</SelectItem>
                    <SelectItem value="Closed">{t('Closed', 'statusLabels')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className={`text-sm font-medium ${isRTL ? 'arabic-text' : ''}`}>
                  {t('Priority', 'tableHeaders')}
                </label>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className={isRTL ? 'text-right' : ''}>
                    <SelectValue placeholder={t('All Priorities', 'controls')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('All Priorities', 'controls')}</SelectItem>
                    <SelectItem value="High">{t('High', 'statusLabels')}</SelectItem>
                    <SelectItem value="Medium">{t('Medium', 'statusLabels')}</SelectItem>
                    <SelectItem value="Low">{t('Low', 'statusLabels')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts Table */}
      <Card className="dashboard-card">
        <CardHeader>
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <CardTitle className={`text-xl ${isRTL ? 'arabic-text' : ''}`}>
                {t('Active Alerts', 'controls')} ({formatNumber(filteredAlerts.length)})
              </CardTitle>
              <CardDescription className={isRTL ? 'arabic-text' : ''}>
                {t('Showing', 'controls')} {formatNumber(filteredAlerts.length)} {t('of', 'controls')} {formatNumber(mockAlerts.length)} {t('total alerts', 'controls')}
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" className={`${isRTL ? 'flex-row-reverse' : ''}`}>
              <ArrowUpDown className="h-4 w-4" />
              <span className={`${isRTL ? 'mr-2 arabic-text' : 'ml-2'}`}>{t('Sort', 'controls')}</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table className={`w-full ${isRTL ? 'rtl-table' : ''}`}>
              <TableHeader>
                <TableRow className={isRTL ? 'flex-row-reverse' : ''}>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Assigned To', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Created', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Scenario', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Risk Score', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Status', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Priority', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Amount', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Customer', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Alert ID', 'tableHeaders')}
                  </TableHead>
                  <TableHead className="table-actions w-12">
                    <MoreHorizontal className="h-4 w-4" />
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAlerts.map((alert) => (
                  <TableRow 
                    key={alert.id} 
                    className={`cursor-pointer hover:bg-saudi-50 ${isRTL ? 'flex-row-reverse' : ''}`}
                    onClick={() => navigate('alert-detail', { alert })}
                  >
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="font-medium">{alert.assignedTo}</div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="text-sm text-muted-foreground">
                        {formatTimeAgo(alert.created)}
                      </div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                      {t(alert.scenario, 'scenarios')}
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-medium number-display ${
                        alert.riskScore >= 80 ? 'bg-error-100 text-error-700' :
                        alert.riskScore >= 60 ? 'bg-warning-100 text-warning-700' :
                        'bg-saudi-100 text-saudi-700'
                      }`}>
                        {formatNumber(alert.riskScore)}
                      </div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      {getStatusBadge(alert.status)}
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      {getPriorityBadge(alert.priority)}
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="font-medium sar-currency">
                        {formatCurrency(alert.amount)}
                      </div>
                      <div className={`text-sm text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
                        {t(alert.transactionType, 'transactionTypes')}
                      </div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="font-medium arabic-text">
                        {alert.customer}
                      </div>
                      <div className="text-sm text-muted-foreground number-display">
                        {alert.customerId}
                      </div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="font-mono text-sm number-display">
                        {alert.id}
                      </div>
                    </TableCell>
                    <TableCell className="table-actions">
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}