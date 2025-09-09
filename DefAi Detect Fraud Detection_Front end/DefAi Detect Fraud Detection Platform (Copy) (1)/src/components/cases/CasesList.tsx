import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { 
  FileText, 
  RefreshCw, 
  Filter, 
  Search,
  MoreHorizontal,
  ArrowUpDown,
  Plus
} from 'lucide-react';

interface CasesListProps {
  navigate: (screen: string, data?: any) => void;
  isRTL: boolean;
  t: (key: string, section?: string) => string;
  formatNumber: (num: number) => string;
  formatCurrency: (amount: number) => string;
  getRiyadhTime?: () => string;
}

export function CasesList({ navigate, isRTL, t, formatNumber, formatCurrency }: CasesListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  // Mock cases data with Arabic customer names and case titles
  const mockCases = [
    {
      id: 'CASE-2024-001',
      title: 'Suspicious Wire Transfer Investigation',
      customer: 'أحمد محمد الأحمد',
      customerId: 'CUS-789123',
      assignedTo: 'Ahmed Al-Rashid',
      priority: 'High',
      status: 'Investigating',
      daysOpen: 1,
      potentialLoss: 75000,
      alertCount: 3,
      lastActivity: new Date('2024-01-20T14:30:45'),
      created: new Date('2024-01-19T09:15:20')
    },
    {
      id: 'CASE-2024-002',
      title: 'ATM Fraud Pattern Analysis',
      customer: 'فاطمة الزهراء',
      customerId: 'CUS-456789',
      assignedTo: 'Sarah Johnson',
      priority: 'Medium',
      status: 'New',
      daysOpen: 2,
      potentialLoss: 25000,
      alertCount: 2,
      lastActivity: new Date('2024-01-20T12:25:10'),
      created: new Date('2024-01-18T15:20:30')
    },
    {
      id: 'CASE-2024-003',
      title: 'Cross-border Transaction Review',
      customer: 'عمر بن خالد',
      customerId: 'CUS-123456',
      assignedTo: 'Mohammed Hassan',
      priority: 'High',
      status: 'Reviewing',
      daysOpen: 3,
      potentialLoss: 150000,
      alertCount: 5,
      lastActivity: new Date('2024-01-20T11:45:20'),
      created: new Date('2024-01-17T10:30:15')
    },
    {
      id: 'CASE-2024-004',
      title: 'Card Payment Anomaly',
      customer: 'ليلى حسان',
      customerId: 'CUS-987654',
      assignedTo: 'Lisa Chen',
      priority: 'Low',
      status: 'Closed',
      daysOpen: 5,
      potentialLoss: 8500,
      alertCount: 1,
      lastActivity: new Date('2024-01-20T10:15:30'),
      created: new Date('2024-01-15T14:20:45')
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
      'New': { 
        label: t('New', 'statusLabels'),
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
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['New'];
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

  const filteredCases = mockCases.filter(caseItem => {
    const matchesSearch = !searchTerm || 
      caseItem.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseItem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseItem.customer.includes(searchTerm) ||
      caseItem.customerId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || caseItem.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || caseItem.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <h1 className={`text-3xl font-bold text-gray-800 mb-2 ${isRTL ? 'arabic-text' : ''}`}>
            {t('Case Management', 'pageHeaders')}
          </h1>
          <p className={`text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
            {t('Fraud investigation cases and workflows', 'pageHeaders')}
          </p>
        </div>
        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Button className={`bg-saudi-500 hover:bg-saudi-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{t('Create Case')}</span>
          </Button>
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
                placeholder={t('Search cases', 'controls')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`${isRTL ? 'pr-10 pl-4 text-right arabic-text' : 'pl-10 pr-4'} h-12`}
              />
            </div>

            {/* Filter Controls */}
            <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 ${isRTL ? 'rtl' : ''}`}>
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
                    <SelectItem value="New">{t('New', 'statusLabels')}</SelectItem>
                    <SelectItem value="Investigating">{t('Investigating', 'statusLabels')}</SelectItem>
                    <SelectItem value="Reviewing">{t('Reviewing', 'statusLabels')}</SelectItem>
                    <SelectItem value="Escalated">{t('Escalated', 'statusLabels')}</SelectItem>
                    <SelectItem value="Closed">{t('Closed', 'statusLabels')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cases Table */}
      <Card className="dashboard-card">
        <CardHeader>
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <CardTitle className={`text-xl ${isRTL ? 'arabic-text' : ''}`}>
                {t('Active Cases', 'controls')} ({formatNumber(filteredCases.length)})
              </CardTitle>
              <CardDescription className={isRTL ? 'arabic-text' : ''}>
                {t('Showing', 'controls')} {formatNumber(filteredCases.length)} {t('of', 'controls')} {formatNumber(mockCases.length)} {t('total cases', 'controls')}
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
                    {t('Days Open', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Potential Loss', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Assigned To', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Priority', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Status', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Customer', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Title', 'tableHeaders')}
                  </TableHead>
                  <TableHead className={`table-header-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                    {t('Case ID', 'tableHeaders')}
                  </TableHead>
                  <TableHead className="table-actions w-12">
                    <MoreHorizontal className="h-4 w-4" />
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCases.map((caseItem) => (
                  <TableRow 
                    key={caseItem.id} 
                    className={`cursor-pointer hover:bg-saudi-50 ${isRTL ? 'flex-row-reverse' : ''}`}
                    onClick={() => navigate('case-detail', { case: caseItem })}
                  >
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="font-medium number-display">
                          {formatNumber(caseItem.daysOpen)}
                        </span>
                        <span className={`text-sm text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
                          {t('days')}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="font-medium sar-currency">
                        {formatCurrency(caseItem.potentialLoss)}
                      </div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="font-medium">{caseItem.assignedTo}</div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      {getPriorityBadge(caseItem.priority)}
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      {getStatusBadge(caseItem.status)}
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="font-medium arabic-text">
                        {caseItem.customer}
                      </div>
                      <div className="text-sm text-muted-foreground number-display">
                        {caseItem.customerId}
                      </div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                      <div className="font-medium">
                        {t(caseItem.title, 'caseTitles')}
                      </div>
                      <div className={`text-sm text-muted-foreground flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="number-display">{formatNumber(caseItem.alertCount)}</span>
                        <span className={isRTL ? 'arabic-text' : ''}>{t('alerts', 'controls')}</span>
                      </div>
                    </TableCell>
                    <TableCell className={`table-data-cell ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="font-mono text-sm number-display">
                        {caseItem.id}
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