import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { 
  AlertTriangle, 
  FileText, 
  TrendingUp, 
  TrendingDown,
  Users,
  DollarSign,
  Activity,
  ArrowRight,
  Shield,
  MapPin
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

interface MainDashboardProps {
  navigate: (screen: string, data?: any) => void;
  isRTL: boolean;
  t: (key: string) => string;
  getMonths: () => string[];
  formatNumber: (num: number) => string;
  formatCurrency: (amount: number) => string;
}

export function MainDashboard({ navigate, isRTL, t, getMonths, formatNumber, formatCurrency }: MainDashboardProps) {
  const months = getMonths();
  
  // Mock data with Saudi-harmonized colors and proper translations
  const alertsByPriority = [
    { name: t('High'), value: 24, color: '#B54330' }, // Saudi error color
    { name: t('Medium'), value: 45, color: '#F5A000' }, // Saudi warning color
    { name: t('Low'), value: 31, color: '#005430' } // Saudi flag green
  ];

  const fraudLossData = [
    { month: months[0], amount: 125000, prevented: 950000 },
    { month: months[1], amount: 89000, prevented: 1200000 },
    { month: months[2], amount: 156000, prevented: 850000 },
    { month: months[3], amount: 78000, prevented: 1400000 },
    { month: months[4], amount: 92000, prevented: 1100000 },
    { month: months[5], amount: 67000, prevented: 1250000 }
  ];

  const scenarioPerformance = [
    { scenario: 'Velocity Check', fired: 45, trueFraud: 32, falsePositive: 13, accuracy: 71 },
    { scenario: 'Geolocation', fired: 38, trueFraud: 29, falsePositive: 9, accuracy: 76 },
    { scenario: 'Amount Anomaly', fired: 52, trueFraud: 41, falsePositive: 11, accuracy: 79 },
    { scenario: 'Time Pattern', fired: 29, trueFraud: 21, falsePositive: 8, accuracy: 72 }
  ];

  const investigatorWorkload = [
    { name: 'Ahmed Al-Rashid', active: 12, closed: 45, pending: 3 },
    { name: 'Sarah Johnson', active: 8, closed: 52, pending: 2 },
    { name: 'Mohammed Hassan', active: 15, closed: 38, pending: 5 },
    { name: 'Lisa Chen', active: 10, closed: 41, pending: 1 }
  ];

  const recentAlerts = [
    {
      id: 'ALT-001',
      customer: 'أحمد محمد الأحمد',
      amount: 'SAR 75,000',
      priority: 'high',
      scenario: 'Velocity Check',
      time: isRTL ? 'منذ دقيقتين' : '2 min ago',
      location: 'Riyadh'
    },
    {
      id: 'ALT-002',
      customer: 'Fatima Al-Zahra',
      amount: 'SAR 25,000',
      priority: 'medium',
      scenario: 'Geolocation',
      time: isRTL ? 'منذ ٥ دقائق' : '5 min ago',
      location: 'Jeddah'
    },
    {
      id: 'ALT-003',
      customer: 'Omar bin Khalid',
      amount: 'SAR 150,000',
      priority: 'high',
      scenario: 'Amount Anomaly',
      time: isRTL ? 'منذ ٨ دقائق' : '8 min ago',
      location: 'Dammam'
    }
  ];

  const getPriorityBadge = (priority: string) => {
    const config = {
      high: { variant: 'destructive' as const, label: t('High') },
      medium: { variant: 'secondary' as const, label: t('Medium') },
      low: { variant: 'outline' as const, label: t('Low') }
    };
    
    const priorityConfig = config[priority as keyof typeof config] || { variant: 'default' as const, label: priority };
    const { variant, label } = priorityConfig;
    return <Badge variant={variant} className={isRTL ? 'arabic-text' : ''}>{label}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Dashboard Header with Saudi Context */}
      <div className="dashboard-header bg-gradient-to-r from-saudi-700 to-saudi-600 rounded-xl p-8 text-white relative overflow-hidden shadow-lg">
        <div className="islamic-pattern-overlay opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="space-y-4">
              <div className="space-y-2">
                <h1 className={`text-3xl font-bold ${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
                  {isRTL ? 'مرحباً بك في DefAI Detect' : 'Welcome to DefAI Detect'}
                </h1>
                <p className="text-saudi-100 text-lg leading-relaxed">
                  {isRTL ? 'حماية النظام المالي للمملكة بتقنية الذكاء الاصطناعي المتقدمة' : 'Protecting the Kingdom\'s financial ecosystem with advanced AI detection'}
                </p>
              </div>
              
              <div className="flex items-center gap-6 text-sm">
                <div className="header-badge">
                  <MapPin className="h-4 w-4" />
                  <span>{isRTL ? 'الحي المالي - الرياض' : 'Riyadh Financial District'}</span>
                </div>
                <div className="header-badge">
                  <Activity className="h-4 w-4" />
                  <span>{isRTL ? 'مراقبة مباشرة' : 'Real-time Monitoring'}</span>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <Shield className="h-24 w-24 text-saudi-300 opacity-40" />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced KPI Cards Grid with Proper Spacing */}
      <div className="kpi-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card className="kpi-card dashboard-card border-l-4 border-l-error-500 hover-lift smooth-transition">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className={`kpi-label ${isRTL ? 'arabic-text' : ''}`}>
              {t('Active Alerts')}
            </CardTitle>
            <AlertTriangle className="h-5 w-5 text-error-500" />
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="kpi-value text-3xl font-bold text-gray-900">
              {formatNumber(124)}
            </div>
            <div className="kpi-change positive flex items-center text-sm">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className={isRTL ? 'arabic-text' : ''}>
                +12% {t('from yesterday')}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="kpi-card dashboard-card border-l-4 border-l-warning-500 hover-lift smooth-transition">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className={`kpi-label ${isRTL ? 'arabic-text' : ''}`}>
              {t('Open Cases')}
            </CardTitle>
            <FileText className="h-5 w-5 text-warning-500" />
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="kpi-value text-3xl font-bold text-gray-900">
              {formatNumber(67)}
            </div>
            <div className="kpi-change negative flex items-center text-sm">
              <TrendingDown className="h-4 w-4 mr-1" />
              <span className={isRTL ? 'arabic-text' : ''}>
                -5% {t('from yesterday')}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="kpi-card dashboard-card border-l-4 border-l-error-400 hover-lift smooth-transition">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className={`kpi-label ${isRTL ? 'arabic-text' : ''}`}>
              {t('Fraud Loss MTD')}
            </CardTitle>
            <DollarSign className="h-5 w-5 text-error-400" />
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="kpi-value text-3xl font-bold text-gray-900 sar-currency">
              {formatCurrency(67000)}
            </div>
            <div className="kpi-change positive flex items-center text-sm">
              <TrendingDown className="h-4 w-4 mr-1" />
              <span className={isRTL ? 'arabic-text' : ''}>
                -23% {t('from last month')}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="kpi-card dashboard-card border-l-4 border-l-saudi-500 hover-lift smooth-transition">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className={`kpi-label ${isRTL ? 'arabic-text' : ''}`}>
              {t('Prevention Rate')}
            </CardTitle>
            <Activity className="h-5 w-5 text-saudi-500" />
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="kpi-value text-3xl font-bold text-saudi-600 number-display">
              94.7%
            </div>
            <div className="kpi-change positive flex items-center text-sm">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className={isRTL ? 'arabic-text' : ''}>
                +2.1% {t('from last month')}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row with Saudi Colors and Proper RTL Support */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Alerts by Priority - Saudi Harmonized */}
        <Card className="dashboard-card hover-lift smooth-transition">
          <CardHeader>
            <CardTitle className={isRTL ? 'arabic-text text-right' : 'text-left'}>
              {isRTL ? 'التنبيهات حسب الأولوية' : 'Alerts by Priority'}
            </CardTitle>
            <CardDescription className={isRTL ? 'arabic-text text-right' : 'text-left'}>
              {isRTL ? 'التوزيع الحالي للتنبيهات النشطة' : 'Current distribution of active alerts'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={alertsByPriority}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${formatNumber(value)}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {alertsByPriority.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [formatNumber(value), '']} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fraud Loss Trend with SAR and Arabic Months */}
        <Card className="dashboard-card hover-lift smooth-transition">
          <CardHeader>
            <CardTitle className={isRTL ? 'arabic-text text-right' : 'text-left'}>
              {isRTL ? 'خسائر الاحتيال مقابل الوقاية' : 'Fraud Loss vs Prevention'}
            </CardTitle>
            <CardDescription className={isRTL ? 'arabic-text text-right' : 'text-left'}>
              {isRTL ? 'اتجاه ٦ أشهر بالريال السعودي' : '6-month trend in SAR'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={fraudLossData} className="chart-container">
                <CartesianGrid strokeDasharray="3 3" stroke="#E7EBE9" />
                <XAxis 
                  dataKey="month" 
                  tick={{ 
                    fontSize: 12, 
                    fontFamily: isRTL ? 'IBM Plex Sans Arabic' : 'SF Pro Display'
                  }}
                />
                <YAxis 
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  formatter={(value: number, name: string) => [
                    formatCurrency(value), 
                    name === 'amount' 
                      ? (isRTL ? 'خسائر الاحتيال' : 'Fraud Loss')
                      : (isRTL ? 'الخسائر المنعة' : 'Loss Prevented')
                  ]}
                  labelFormatter={(label) => `${isRTL ? 'الشهر' : 'Month'}: ${label}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#B54330" 
                  name="Fraud Loss" 
                  strokeWidth={3}
                  dot={{ fill: '#B54330', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="prevented" 
                  stroke="#005430" 
                  name="Loss Prevented" 
                  strokeWidth={3}
                  dot={{ fill: '#005430', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Scenario Performance & Recent Alerts with Enhanced Spacing */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Top Firing Scenarios with Accuracy */}
        <Card className="dashboard-card hover-lift smooth-transition">
          <CardHeader>
            <CardTitle className={isRTL ? 'arabic-text text-right' : 'text-left'}>
              {t('Top Firing Scenarios')}
            </CardTitle>
            <CardDescription className={isRTL ? 'arabic-text text-right' : 'text-left'}>
              {t('Performance metrics for active scenarios')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {scenarioPerformance.map((scenario, index) => (
                <div key={index} className="scenario-metric space-y-3 p-4 rounded-lg bg-gray-50 hover:bg-saudi-50 smooth-transition">
                  <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="scenario-title font-semibold text-saudi-800">{scenario.scenario}</span>
                    <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="outline" className="text-xs">
                        {formatNumber(scenario.fired)} {isRTL ? 'تنبيه' : 'alerts'}
                      </Badge>
                      <Badge 
                        className={`text-xs ${
                          scenario.accuracy >= 75 ? 'accuracy-high' : 
                          scenario.accuracy >= 60 ? 'accuracy-medium' : 
                          'accuracy-low'
                        }`}
                      >
                        {formatNumber(scenario.accuracy)}%
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className={`flex justify-between text-sm ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                      <span className="text-saudi-600">
                        {isRTL ? 'احتيال صحيح' : 'True Fraud'}: {formatNumber(scenario.trueFraud)}
                      </span>
                      <span className="text-warning-600">
                        {isRTL ? 'إيجابية خاطئة' : 'False Positive'}: {formatNumber(scenario.falsePositive)}
                      </span>
                    </div>
                    <Progress 
                      value={(scenario.trueFraud / scenario.fired) * 100} 
                      className="h-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent High Priority Alerts with Saudi Context */}
        <Card className="dashboard-card hover-lift smooth-transition">
          <CardHeader className={`flex flex-row items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <CardTitle className={isRTL ? 'arabic-text' : ''}>
                {t('Recent High Priority Alerts')}
              </CardTitle>
              <CardDescription className={isRTL ? 'arabic-text' : ''}>
                {t('Latest alerts requiring immediate attention')}
              </CardDescription>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('alerts')}
              className="text-saudi-600 hover:text-saudi-700 hover:bg-saudi-50"
            >
              <span className={isRTL ? 'arabic-text' : ''}>{t('View All')}</span>
              <ArrowRight className={`h-4 w-4 ${isRTL ? 'mr-1 rotate-180' : 'ml-1'}`} />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAlerts.map((alert, index) => (
                <div 
                  key={index} 
                  className={`flex items-center justify-between p-4 border rounded-lg hover:bg-saudi-50 cursor-pointer smooth-transition hover-lift ${isRTL ? 'flex-row-reverse' : ''}`}
                  onClick={() => navigate('alert-detail', { alert })}
                >
                  <div className={`space-y-2 flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                      <span className="font-medium text-sm number-display">{alert.id}</span>
                      {getPriorityBadge(alert.priority)}
                    </div>
                    <p className="text-sm arabic-text font-medium">{alert.customer}</p>
                    <div className={`flex items-center gap-3 text-xs text-muted-foreground ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                      <span>{alert.scenario}</span>
                      <span>•</span>
                      <span className="sar-currency font-medium">{alert.amount}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{alert.location}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground ml-4">
                    {alert.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Investigator Workload with Saudi Colors and RTL Support */}
      <Card className="dashboard-card hover-lift smooth-transition">
        <CardHeader>
          <CardTitle className={isRTL ? 'arabic-text text-right' : 'text-left'}>
            {t('Investigator Workload')}
          </CardTitle>
          <CardDescription className={isRTL ? 'arabic-text text-right' : 'text-left'}>
            {t('Current case distribution across team members')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={investigatorWorkload} className="chart-container">
              <CartesianGrid strokeDasharray="3 3" stroke="#E7EBE9" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  formatNumber(value),
                  name === 'active' ? (isRTL ? 'حالات نشطة' : 'Active Cases') :
                  name === 'pending' ? (isRTL ? 'في انتظار المراجعة' : 'Pending Review') :
                  (isRTL ? 'مغلقة هذا الشهر' : 'Closed This Month')
                ]}
              />
              <Bar dataKey="active" fill="#B54330" name="Active Cases" radius={[2, 2, 0, 0]} />
              <Bar dataKey="pending" fill="#F5A000" name="Pending Review" radius={[2, 2, 0, 0]} />
              <Bar dataKey="closed" fill="#005430" name="Closed This Month" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}