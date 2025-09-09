import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Slider } from '../ui/slider';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Bell, 
  Settings, 
  Users, 
  Mail,
  Smartphone,
  Clock,
  CheckCircle,
  AlertTriangle,
  Activity,
  Filter,
  Download,
  Plus,
  Edit,
  Trash2,
  Play,
  Pause,
  Flag,
  Crown
} from 'lucide-react';

interface SupervisoryNotificationsProps {
  navigate: (screen: string, data?: any) => void;
  isRTL: boolean;
  t: (key: string, section?: string) => string;
  formatNumber: (num: number) => string;
  formatDate: (date: Date) => string;
}

export function SupervisoryNotifications({ 
  navigate, 
  isRTL, 
  t, 
  formatNumber, 
  formatDate 
}: SupervisoryNotificationsProps) {
  const [selectedThreshold, setSelectedThreshold] = useState<string | null>(null);
  const [thresholds, setThresholds] = useState([
    {
      id: 'high-priority-alerts',
      name: isRTL ? 'تنبيهات عالية الأولوية' : 'High Priority Alerts',
      description: isRTL ? 'تنبيه عندما تتجاوز التنبيهات عالية الأولوية الحد المحدد' : 'Alert when High priority alerts exceed threshold',
      threshold: [10],
      timeWindow: '30',
      unit: isRTL ? 'دقيقة' : 'minutes',
      isActive: true,
      lastTriggered: new Date('2024-01-20T14:30:00'),
      triggerCount: 5
    },
    {
      id: 'fraud-loss-spike',
      name: isRTL ? 'ارتفاع خسائر الاحتيال' : 'Fraud Loss Spike',
      description: isRTL ? 'تنبيه عند ارتفاع الخسائر المؤكدة فوق المبلغ المحدد' : 'Alert when confirmed losses exceed amount threshold',
      threshold: [50000],
      timeWindow: '24',
      unit: isRTL ? 'ساعة' : 'hours',
      isActive: true,
      lastTriggered: new Date('2024-01-19T09:15:00'),
      triggerCount: 2
    },
    {
      id: 'scenario-performance',
      name: isRTL ? 'أداء السيناريوهات' : 'Scenario Performance',
      description: isRTL ? 'تنبيه عند انخفاض دقة السيناريو تحت النسبة المحددة' : 'Alert when scenario accuracy drops below percentage',
      threshold: [70],
      timeWindow: '1',
      unit: isRTL ? 'يوم' : 'day',
      isActive: false,
      lastTriggered: null,
      triggerCount: 0
    }
  ]);

  const [notificationChannels, setNotificationChannels] = useState([
    {
      id: 'in-app',
      name: isRTL ? 'إشعارات داخل التطبيق' : 'In-app Notifications',
      icon: Bell,
      enabled: true,
      config: { sound: true, desktop: true }
    },
    {
      id: 'email',
      name: isRTL ? 'البريد الإلكتروني' : 'Email Notifications',
      icon: Mail,
      enabled: true,
      config: { 
        smtp: 'notifications@defai-detect.sa',
        priority: 'high'
      }
    },
    {
      id: 'sms',
      name: isRTL ? 'رسائل SMS' : 'SMS Notifications',
      icon: Smartphone,
      enabled: false,
      config: { 
        gateway: 'sama-gateway',
        emergency: true
      }
    }
  ]);

  const [recipients, setRecipients] = useState([
    {
      id: 'compliance-manager',
      name: 'Ahmed Al-Rashid',
      role: isRTL ? 'مدير الامتثال' : 'Compliance Manager',
      email: 'ahmed.alrashid@defai-detect.sa',
      phone: '+966-50-123-4567',
      channels: ['in-app', 'email'],
      isActive: true
    },
    {
      id: 'sama-liaison', 
      name: 'Sarah Johnson',
      role: isRTL ? 'منسق ساما' : 'SAMA Liaison',
      email: 'sarah.johnson@defai-detect.sa',
      phone: '+966-50-234-5678',
      channels: ['in-app', 'email', 'sms'],
      isActive: true
    },
    {
      id: 'risk-officer',
      name: 'Mohammed Hassan',
      role: isRTL ? 'مسؤول المخاطر' : 'Risk Officer',
      email: 'mohammed.hassan@defai-detect.sa',
      phone: '+966-50-345-6789',
      channels: ['in-app'],
      isActive: false
    }
  ]);

  // Mock notification log data
  const notificationLog = [
    {
      id: 'NOT-2024-001',
      rule: isRTL ? 'تنبيهات عالية الأولوية' : 'High Priority Alerts',
      trigger: isRTL ? 'تم تجاوز ١٠ تنبيهات في ٣٠ دقيقة' : 'Exceeded 10 alerts in 30 minutes',
      recipients: ['Ahmed Al-Rashid', 'Sarah Johnson'],
      channels: ['in-app', 'email'],
      status: 'delivered',
      timestamp: new Date('2024-01-20T14:30:00'),
      acknowledged: true,
      acknowledgedBy: 'Ahmed Al-Rashid'
    },
    {
      id: 'NOT-2024-002',
      rule: isRTL ? 'ارتفاع خسائر الاحتيال' : 'Fraud Loss Spike',
      trigger: isRTL ? 'خسائر تتجاوز ٥٠,٠٠٠ ر.س في ٢٤ ساعة' : 'Losses exceed SAR 50,000 in 24 hours',
      recipients: ['Ahmed Al-Rashid', 'Sarah Johnson'],
      channels: ['in-app', 'email', 'sms'],
      status: 'delivered',
      timestamp: new Date('2024-01-19T09:15:00'),
      acknowledged: true,
      acknowledgedBy: 'Sarah Johnson'
    },
    {
      id: 'NOT-2024-003',
      rule: isRTL ? 'تنبيهات عالية الأولوية' : 'High Priority Alerts',
      trigger: isRTL ? 'تم تجاوز ١٠ تنبيهات في ٣٠ دقيقة' : 'Exceeded 10 alerts in 30 minutes',
      recipients: ['Ahmed Al-Rashid'],
      channels: ['in-app', 'email'],
      status: 'pending',
      timestamp: new Date('2024-01-18T16:45:00'),
      acknowledged: false
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return (
          <Badge className="bg-saudi-100 text-saudi-700 border-saudi-200">
            <CheckCircle className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'تم التسليم' : 'Delivered'}</span>
          </Badge>
        );
      case 'pending':
        return (
          <Badge className="bg-warning-100 text-warning-700 border-warning-200">
            <Clock className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'معلق' : 'Pending'}</span>
          </Badge>
        );
      case 'failed':
        return (
          <Badge className="bg-error-100 text-error-700 border-error-200">
            <AlertTriangle className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'فشل' : 'Failed'}</span>
          </Badge>
        );
      default:
        return null;
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${formatNumber(diffInMinutes)} ${isRTL ? 'دقيقة مضت' : 'min ago'}`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${formatNumber(hours)} ${isRTL ? 'ساعة مضت' : 'hours ago'}`;
    } else {
      const days = Math.floor(diffInMinutes / 1440);
      return `${formatNumber(days)} ${isRTL ? 'يوم مضى' : 'days ago'}`;
    }
  };

  return (
    <div className="space-y-6">
      {/* SAMA Supervisory Notifications Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div className="relative">
            <div className="w-14 h-14 bg-saudi-500 rounded-xl shadow-lg flex items-center justify-center border border-saudi-400">
              <Bell className="h-7 w-7 text-white" />
            </div>
            <div className="absolute -top-1 -right-1">
              <div className="w-6 h-4 bg-saudi-500 rounded-sm shadow-sm border border-saudi-300 flex items-center justify-center">
                <Flag className="h-3 w-3 text-white" />
              </div>
            </div>
          </div>
          <div>
            <h1 className={`text-3xl font-bold text-gray-800 mb-2 ${isRTL ? 'arabic-text' : ''}`}>
              {t('Supervisory Notifications', 'samaCompliance')}
            </h1>
            <p className={`text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
              {isRTL ? 'إعدادات وإدارة الإشعارات التنظيمية' : 'Configure and manage regulatory notifications'}
            </p>
          </div>
        </div>
        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Badge className="bg-saudi-100 text-saudi-700 border-saudi-300 px-3 py-1">
            <Activity className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{formatNumber(3)} {isRTL ? 'نشط' : 'Active'}</span>
          </Badge>
          <Button className={`bg-saudi-500 hover:bg-saudi-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'قاعدة جديدة' : 'New Rule'}</span>
          </Button>
        </div>
      </div>

      {/* Configuration Tabs */}
      <Tabs defaultValue="thresholds" className="space-y-6">
        <TabsList className={`grid w-full grid-cols-4 ${isRTL ? 'rtl' : ''}`}>
          <TabsTrigger value="thresholds" className={`${isRTL ? 'arabic-text' : ''}`}>
            {t('Alert Thresholds', 'samaCompliance')}
          </TabsTrigger>
          <TabsTrigger value="channels" className={`${isRTL ? 'arabic-text' : ''}`}>
            {isRTL ? 'قنوات الإشعار' : 'Notification Channels'}
          </TabsTrigger>
          <TabsTrigger value="recipients" className={`${isRTL ? 'arabic-text' : ''}`}>
            {isRTL ? 'المستلمون' : 'Recipients'}
          </TabsTrigger>
          <TabsTrigger value="log" className={`${isRTL ? 'arabic-text' : ''}`}>
            {t('Submission Log', 'samaCompliance')}
          </TabsTrigger>
        </TabsList>

        {/* Alert Thresholds Configuration */}
        <TabsContent value="thresholds">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Threshold Settings List */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className={`text-lg ${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
                  {t('Alert Thresholds', 'samaCompliance')}
                </CardTitle>
                <CardDescription className={`${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
                  {isRTL ? 'تكوين حدود التنبيه للإشعارات الإشرافية' : 'Configure alert thresholds for supervisory notifications'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {thresholds.map((threshold) => (
                    <div
                      key={threshold.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                        selectedThreshold === threshold.id 
                          ? 'border-saudi-400 bg-saudi-50 shadow-sm' 
                          : 'border-gray-200 hover:border-saudi-300 hover:bg-gray-50'
                      }`}
                      onClick={() => setSelectedThreshold(threshold.id)}
                    >
                      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <Switch
                              checked={threshold.isActive}
                              onCheckedChange={(checked) => {
                                setThresholds(prev => prev.map(t => 
                                  t.id === threshold.id ? { ...t, isActive: checked } : t
                                ));
                              }}
                            />
                            <span className={`font-medium ${isRTL ? 'arabic-text' : ''}`}>
                              {threshold.name}
                            </span>
                          </div>
                        </div>
                        
                        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          {threshold.isActive ? (
                            <Badge className="bg-saudi-100 text-saudi-700">
                              <Activity className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                              <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'نشط' : 'Active'}</span>
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="bg-gray-100 text-gray-500">
                              <Pause className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                              <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'متوقف' : 'Paused'}</span>
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <p className={`text-sm text-muted-foreground mt-2 ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                        {threshold.description}
                      </p>
                      
                      <div className={`mt-3 flex items-center gap-4 text-sm ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
                        <span className={`text-gray-600 ${isRTL ? 'arabic-text' : ''}`}>
                          {isRTL ? 'الحد' : 'Threshold'}: <span className="font-medium number-display">{formatNumber(threshold.threshold[0])}</span>
                        </span>
                        <span className={`text-gray-600 ${isRTL ? 'arabic-text' : ''}`}>
                          {isRTL ? 'النافذة الزمنية' : 'Window'}: <span className="font-medium">{threshold.timeWindow} {threshold.unit}</span>
                        </span>
                        {threshold.lastTriggered && (
                          <span className={`text-gray-500 ${isRTL ? 'arabic-text' : ''}`}>
                            {isRTL ? 'آخر تفعيل' : 'Last triggered'}: {formatTimeAgo(threshold.lastTriggered)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Threshold Configuration Panel */}
            {selectedThreshold && (
              <Card className="dashboard-card">
                <CardHeader>
                  <CardTitle className={`text-lg ${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
                    {isRTL ? 'تكوين الحد' : 'Configure Threshold'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const threshold = thresholds.find(t => t.id === selectedThreshold);
                    if (!threshold) return null;
                    
                    return (
                      <div className="space-y-6">
                        <div className="space-y-3">
                          <Label className={`${isRTL ? 'arabic-text' : ''}`}>
                            {threshold.name}
                          </Label>
                          <p className={`text-sm text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
                            {threshold.description}
                          </p>
                        </div>

                        <div className="space-y-3">
                          <Label className={`${isRTL ? 'arabic-text' : ''}`}>
                            {isRTL ? 'قيمة الحد' : 'Threshold Value'}
                          </Label>
                          <div className="space-y-2">
                            <Slider
                              value={threshold.threshold}
                              onValueChange={(value) => {
                                setThresholds(prev => prev.map(t => 
                                  t.id === threshold.id ? { ...t, threshold: value } : t
                                ));
                              }}
                              max={threshold.id === 'fraud-loss-spike' ? 100000 : 50}
                              min={1}
                              step={threshold.id === 'fraud-loss-spike' ? 1000 : 1}
                              className="w-full"
                            />
                            <div className={`flex justify-between text-sm text-muted-foreground ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <span className={`number-display ${isRTL ? 'arabic-text' : ''}`}>
                                {formatNumber(threshold.threshold[0])}
                              </span>
                              <span className={`${isRTL ? 'arabic-text' : ''}`}>
                                {threshold.id === 'fraud-loss-spike' 
                                  ? (isRTL ? 'ر.س' : 'SAR')
                                  : threshold.id === 'scenario-performance' 
                                  ? '%'
                                  : (isRTL ? 'تنبيهات' : 'alerts')
                                }
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label className={`${isRTL ? 'arabic-text' : ''}`}>
                            {isRTL ? 'النافذة الزمنية' : 'Time Window'}
                          </Label>
                          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <Input
                              type="number"
                              value={threshold.timeWindow}
                              onChange={(e) => {
                                setThresholds(prev => prev.map(t => 
                                  t.id === threshold.id ? { ...t, timeWindow: e.target.value } : t
                                ));
                              }}
                              className={`w-24 ${isRTL ? 'text-right' : ''}`}
                            />
                            <Select defaultValue={threshold.unit}>
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value={isRTL ? 'دقيقة' : 'minutes'}>
                                  {isRTL ? 'دقيقة' : 'Minutes'}
                                </SelectItem>
                                <SelectItem value={isRTL ? 'ساعة' : 'hours'}>
                                  {isRTL ? 'ساعة' : 'Hours'}
                                </SelectItem>
                                <SelectItem value={isRTL ? 'يوم' : 'day'}>
                                  {isRTL ? 'يوم' : 'Days'}
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className={`flex items-center justify-between pt-4 border-t ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <Switch
                              checked={threshold.isActive}
                              onCheckedChange={(checked) => {
                                setThresholds(prev => prev.map(t => 
                                  t.id === threshold.id ? { ...t, isActive: checked } : t
                                ));
                              }}
                            />
                            <Label className={`${isRTL ? 'arabic-text' : ''}`}>
                              {isRTL ? 'تفعيل هذا الحد' : 'Enable this threshold'}
                            </Label>
                          </div>
                          
                          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <Button variant="outline" size="sm">
                              <Play className={`h-4 w-4 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                              <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'اختبار' : 'Test'}</span>
                            </Button>
                            <Button size="sm" className="bg-saudi-500 hover:bg-saudi-600">
                              <CheckCircle className={`h-4 w-4 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                              <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'حفظ' : 'Save'}</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Notification Channels */}
        <TabsContent value="channels">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {notificationChannels.map((channel) => (
              <Card key={channel.id} className="dashboard-card">
                <CardHeader>
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <channel.icon className="h-6 w-6 text-saudi-600" />
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <CardTitle className={`text-lg ${isRTL ? 'arabic-text' : ''}`}>
                        {channel.name}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Label className={`${isRTL ? 'arabic-text' : ''}`}>
                        {isRTL ? 'حالة التفعيل' : 'Status'}
                      </Label>
                      <Switch
                        checked={channel.enabled}
                        onCheckedChange={(checked) => {
                          setNotificationChannels(prev => prev.map(c => 
                            c.id === channel.id ? { ...c, enabled: checked } : c
                          ));
                        }}
                      />
                    </div>

                    {channel.enabled && (
                      <div className="space-y-3 pt-3 border-t border-gray-200">
                        {channel.id === 'email' && (
                          <>
                            <div className="space-y-2">
                              <Label className={`text-sm ${isRTL ? 'arabic-text' : ''}`}>
                                {isRTL ? 'خادم SMTP' : 'SMTP Server'}
                              </Label>
                              <Input
                                value={channel.config.smtp}
                                className={`text-sm ${isRTL ? 'text-right' : ''}`}
                                disabled
                              />
                            </div>
                            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <Label className={`text-sm ${isRTL ? 'arabic-text' : ''}`}>
                                {isRTL ? 'أولوية عالية' : 'High Priority'}
                              </Label>
                              <Switch checked={true} disabled />
                            </div>
                          </>
                        )}
                        
                        {channel.id === 'in-app' && (
                          <>
                            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <Label className={`text-sm ${isRTL ? 'arabic-text' : ''}`}>
                                {isRTL ? 'صوت الإشعار' : 'Notification Sound'}
                              </Label>
                              <Switch checked={channel.config.sound} />
                            </div>
                            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <Label className={`text-sm ${isRTL ? 'arabic-text' : ''}`}>
                                {isRTL ? 'إشعارات سطح المكتب' : 'Desktop Notifications'}
                              </Label>
                              <Switch checked={channel.config.desktop} />
                            </div>
                          </>
                        )}

                        {channel.id === 'sms' && (
                          <>
                            <div className="space-y-2">
                              <Label className={`text-sm ${isRTL ? 'arabic-text' : ''}`}>
                                {isRTL ? 'بوابة الرسائل' : 'SMS Gateway'}
                              </Label>
                              <Input
                                value={channel.config.gateway}
                                className={`text-sm ${isRTL ? 'text-right' : ''}`}
                                disabled
                              />
                            </div>
                            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <Label className={`text-sm ${isRTL ? 'arabic-text' : ''}`}>
                                {isRTL ? 'الطوارئ فقط' : 'Emergency Only'}
                              </Label>
                              <Switch checked={channel.config.emergency} />
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Recipients Management */}
        <TabsContent value="recipients">
          <Card className="dashboard-card">
            <CardHeader>
              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <CardTitle className={`text-lg ${isRTL ? 'arabic-text' : ''}`}>
                    {isRTL ? 'إدارة المستلمين' : 'Recipient Management'}
                  </CardTitle>
                  <CardDescription className={`${isRTL ? 'arabic-text' : ''}`}>
                    {isRTL ? 'إدارة المستلمين والأدوار للإشعارات الإشرافية' : 'Manage recipients and roles for supervisory notifications'}
                  </CardDescription>
                </div>
                <Button className={`bg-saudi-500 hover:bg-saudi-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'إضافة مستلم' : 'Add Recipient'}</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recipients.map((recipient) => (
                  <div key={recipient.id} className="p-4 border rounded-lg">
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Switch
                            checked={recipient.isActive}
                            onCheckedChange={(checked) => {
                              setRecipients(prev => prev.map(r => 
                                r.id === recipient.id ? { ...r, isActive: checked } : r
                              ));
                            }}
                          />
                        </div>
                        <div className={isRTL ? 'text-right' : 'text-left'}>
                          <h4 className="font-medium">{recipient.name}</h4>
                          <p className={`text-sm text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
                            {recipient.role}
                          </p>
                          <div className={`flex items-center gap-4 text-xs text-muted-foreground mt-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <span>{recipient.email}</span>
                            <span>{recipient.phone}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          {recipient.channels.map((channel) => (
                            <Badge key={channel} variant="outline" className="text-xs">
                              {channel === 'in-app' && <Bell className="w-3 h-3" />}
                              {channel === 'email' && <Mail className="w-3 h-3" />}
                              {channel === 'sms' && <Smartphone className="w-3 h-3" />}
                            </Badge>
                          ))}
                        </div>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Log */}
        <TabsContent value="log">
          <Card className="dashboard-card">
            <CardHeader>
              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <CardTitle className={`text-lg ${isRTL ? 'arabic-text' : ''}`}>
                    {t('Submission Log', 'samaCompliance')}
                  </CardTitle>
                  <CardDescription className={`${isRTL ? 'arabic-text' : ''}`}>
                    {isRTL ? 'سجل إرسال الإشعارات الإشرافية' : 'Supervisory notification submission history'}
                  </CardDescription>
                </div>
                <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Button variant="outline" size="sm">
                    <Filter className={`h-4 w-4 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                    <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'تصفية' : 'Filter'}</span>
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className={`h-4 w-4 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                    <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'تصدير' : 'Export'}</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table className={`w-full ${isRTL ? 'rtl-table' : ''}`}>
                  <TableHeader>
                    <TableRow>
                      <TableHead className={`${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                        {isRTL ? 'الوقت' : 'Timestamp'}
                      </TableHead>
                      <TableHead className={`${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                        {isRTL ? 'القاعدة' : 'Rule'}
                      </TableHead>
                      <TableHead className={`${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                        {isRTL ? 'المحفز' : 'Trigger'}
                      </TableHead>
                      <TableHead className={`${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                        {isRTL ? 'المستلمون' : 'Recipients'}
                      </TableHead>
                      <TableHead className={`${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                        {isRTL ? 'الحالة' : 'Status'}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {notificationLog.map((log) => (
                      <TableRow key={log.id} className="hover:bg-saudi-50">
                        <TableCell className={`${isRTL ? 'text-right' : 'text-left'}`}>
                          <div>
                            <div className="font-medium text-sm">
                              {formatDate(log.timestamp)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {formatTimeAgo(log.timestamp)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className={`${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                          {log.rule}
                        </TableCell>
                        <TableCell className={`${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                          <div className="text-sm">{log.trigger}</div>
                        </TableCell>
                        <TableCell className={`${isRTL ? 'text-right' : 'text-left'}`}>
                          <div className="space-y-1">
                            {log.recipients.map((recipient, index) => (
                              <div key={index} className="text-sm">
                                {recipient}
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className={`${isRTL ? 'text-right' : 'text-left'}`}>
                          <div className="space-y-2">
                            {getStatusBadge(log.status)}
                            {log.acknowledged && (
                              <div className={`text-xs text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
                                {isRTL ? 'تم الإقرار بواسطة' : 'Acknowledged by'}: {log.acknowledgedBy}
                              </div>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}