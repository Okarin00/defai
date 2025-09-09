import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Shield, 
  Bell, 
  Target, 
  FileText,
  TrendingUp,
  TrendingDown,
  Settings,
  Flag,
  Lock,
  CheckCircle,
  Clock,
  AlertCircle,
  BarChart3,
  Users,
  Search,
  Zap,
  Eye,
  Brain,
  Smartphone,
  ShieldCheck,
  Globe,
  BookOpen,
  Activity,
  Database,
  MessageSquare,
  FileCheck,
  DollarSign,
  Microscope,
  Crown
} from 'lucide-react';

interface SAMAComplianceProps {
  navigate: (screen: string, data?: any) => void;
  isRTL: boolean;
  t: (key: string, section?: string) => string;
  formatNumber: (num: number) => string;
  formatCurrency: (amount: number) => string;
}

export function SAMACompliance({ navigate, isRTL, t, formatNumber, formatCurrency }: SAMAComplianceProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Compliance Status Overview Data
  const complianceCards = [
    {
      id: 'supervisory-notifications',
      title: t('Active Supervisory Notifications', 'samaCompliance'),
      count: 3,
      status: 'active',
      icon: Bell,
      trend: 'stable',
      buttonLabel: t('Configure', 'samaCompliance'),
      onClick: () => navigate('supervisory-notifications')
    },
    {
      id: 'detection-scenarios',
      title: t('Detection Scenarios Active', 'samaCompliance'),
      count: 12,
      status: 'active', 
      icon: Target,
      trend: 'up',
      percentage: 94.7,
      subtitle: `${formatNumber(94.7)}% ${t('Coverage', 'samaCompliance')}`,
      buttonLabel: t('Configure', 'samaCompliance'),
      onClick: () => navigate('scenarios')
    },
    {
      id: 'cases-investigation',
      title: t('Cases Under Investigation', 'samaCompliance'),
      count: 8,
      status: 'active',
      icon: FileText,
      trend: 'down',
      buttonLabel: t('View All', 'ui'),
      onClick: () => navigate('cases')
    },
    {
      id: 'strategy-compliance',
      title: t('Strategy Compliance Score', 'samaCompliance'),
      count: 0,
      status: 'coming-soon',
      icon: BarChart3,
      comingSoonLabel: t('Q2 2025', 'samaCompliance'),
      buttonLabel: t('Notify Me', 'samaCompliance')
    }
  ];

  // Feature Categories with Phase Indicators
  const featureCategories = [
    {
      id: 'governance-oversight',
      title: t('Governance & Oversight', 'samaCompliance'),
      icon: Crown,
      features: [
        {
          name: t('Management Information', 'samaCompliance'),
          icon: BarChart3,
          status: 'partial',
          phase: t('Phase 1', 'samaCompliance'),
          subFeatures: [
            { name: t('Detection Metrics Dashboard', 'samaCompliance'), available: true },
            { name: t('Loss Dashboard', 'samaCompliance'), available: true },
            { name: 'KRI/KPI Configuration', available: false, expected: t('Q2 2025', 'samaCompliance') }
          ]
        },
        {
          name: t('Supervisory Notifications', 'samaCompliance'),
          icon: Bell,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          onClick: () => navigate('supervisory-notifications'),
          subFeatures: [
            { name: t('Notification Rules', 'samaCompliance'), available: true },
            { name: t('Submission Log', 'samaCompliance'), available: true },
            { name: t('Alert Thresholds', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('Counter-Fraud Strategy', 'samaCompliance'),
          icon: ShieldCheck,
          status: 'coming-soon',
          expected: t('Q2 2025', 'samaCompliance')
        },
        {
          name: t('Policy Management', 'samaCompliance'),
          icon: FileCheck,
          status: 'coming-soon',
          expected: t('Q2 2025', 'samaCompliance')
        },
        {
          name: t('CFGC Committee', 'samaCompliance'),
          icon: Users,
          status: 'coming-soon',
          expected: t('Q3 2025', 'samaCompliance')
        }
      ]
    },
    {
      id: 'risk-prevention',
      title: t('Risk & Prevention', 'samaCompliance'),
      icon: Shield,
      features: [
        {
          name: t('Detection Scenarios', 'samaCompliance'),
          icon: Target,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          onClick: () => navigate('scenarios'),
          subFeatures: [
            { name: t('Scenario Builder', 'samaCompliance'), available: true },
            { name: t('Rule Configuration', 'samaCompliance'), available: true },
            { name: t('Testing Lab', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('Behavioral Analytics', 'samaCompliance'),
          icon: Brain,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          onClick: () => navigate('behavioral-profile'),
          subFeatures: [
            { name: t('Risk Signals', 'samaCompliance'), available: true },
            { name: t('Pattern Analysis', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('Device Intelligence', 'samaCompliance'),
          icon: Smartphone,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          subFeatures: [
            { name: t('Fingerprint Profiles', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('Risk Framework', 'samaCompliance'),
          icon: Shield,
          status: 'coming-soon',
          expected: t('Q2 2025', 'samaCompliance')
        },
        {
          name: t('Threat Intelligence', 'samaCompliance'),
          icon: Globe,
          status: 'coming-soon',
          expected: t('Q3 2025', 'samaCompliance')
        },
        {
          name: t('Training & Awareness', 'samaCompliance'),
          icon: BookOpen,
          status: 'coming-soon',
          expected: t('Q3 2025', 'samaCompliance')
        }
      ]
    },
    {
      id: 'detection-monitoring',
      title: t('Detection & Monitoring', 'samaCompliance'),
      icon: Eye,
      features: [
        {
          name: t('Real-Time Detection', 'samaCompliance'),
          icon: Zap,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          onClick: () => navigate('alerts'),
          subFeatures: [
            { name: t('Alert Dashboard', 'samaCompliance'), available: true },
            { name: t('Priority Queue', 'samaCompliance'), available: true },
            { name: t('Detection Performance', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('Analytics Dashboard', 'samaCompliance'),
          icon: BarChart3,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          onClick: () => navigate('dashboard'),
          subFeatures: [
            { name: t('Fraud Patterns', 'samaCompliance'), available: true },
            { name: t('Anomaly Explorer', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('AML Screening', 'samaCompliance'),
          icon: Shield,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          onClick: () => navigate('aml-screening'),
          subFeatures: [
            { name: t('Screening Queue', 'samaCompliance'), available: true },
            { name: t('Decision Log', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('AI-Powered Detection', 'samaCompliance'),
          icon: Brain,
          status: 'coming-soon',
          expected: t('Q3 2025', 'samaCompliance')
        }
      ]
    },
    {
      id: 'response-management',
      title: t('Response Management', 'samaCompliance'),
      icon: MessageSquare,
      features: [
        {
          name: t('Case Management', 'samaCompliance'),
          icon: FileText,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          onClick: () => navigate('cases'),
          subFeatures: [
            { name: t('Active Cases', 'samaCompliance'), available: true },
            { name: t('Assignment Rules', 'samaCompliance'), available: true },
            { name: t('Investigation Tools', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('Loss Tracking', 'samaCompliance'),
          icon: DollarSign,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          subFeatures: [
            { name: t('Loss Dashboard', 'samaCompliance'), available: true },
            { name: t('Recovery Status', 'samaCompliance'), available: true },
            { name: t('Monthly Reports', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('Advanced Search', 'samaCompliance'),
          icon: Search,
          status: 'active',
          phase: t('Phase 1', 'samaCompliance'),
          onClick: () => navigate('search'),
          subFeatures: [
            { name: t('Cross-Entity Search', 'samaCompliance'), available: true }
          ]
        },
        {
          name: t('Root Cause Analysis', 'samaCompliance'),
          icon: Microscope,
          status: 'active',
          phase: 'Basic',
          subFeatures: [
            { name: t('Pattern Insights', 'samaCompliance'), available: true }
          ]
        }
      ]
    }
  ];

  const getStatusBadge = (status: string, phase?: string, expected?: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-saudi-100 text-saudi-700 border-saudi-200 hover:bg-saudi-200">
            <CheckCircle className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{t('Available', 'samaCompliance')}</span>
          </Badge>
        );
      case 'partial':
        return (
          <Badge className="bg-warning-100 text-warning-700 border-warning-200">
            <Clock className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{t('Partial', 'samaCompliance')}</span>
          </Badge>
        );
      case 'coming-soon':
        return (
          <Badge variant="outline" className="bg-gray-100 text-gray-600 border-gray-300 opacity-60">
            <Lock className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
            <span className={isRTL ? 'arabic-text' : ''}>{t('Coming Soon', 'samaCompliance')}</span>
            {expected && <span className="ml-1">{expected}</span>}
          </Badge>
        );
      default:
        return null;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-saudi-600" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-error-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* SAMA Compliance Header with Saudi Flag */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div className="relative">
            <div className="w-16 h-12 bg-saudi-500 rounded-lg shadow-lg flex items-center justify-center border border-saudi-400">
              <Flag className="h-8 w-8 text-white" />
            </div>
            <div className="absolute -top-1 -right-1">
              <Crown className="h-5 w-5 text-saudi-300" />
            </div>
          </div>
          <div>
            <h1 className={`text-3xl font-bold text-gray-800 mb-2 ${isRTL ? 'arabic-text' : ''}`}>
              {t('SAMA Compliance Dashboard', 'samaCompliance')}
            </h1>
            <p className={`text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
              {t('Regulatory compliance monitoring and reporting', 'samaCompliance')}
            </p>
          </div>
        </div>
        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Badge className="bg-saudi-100 text-saudi-700 border-saudi-300 px-3 py-1">
            <div className={`w-2 h-2 bg-saudi-500 rounded-full animate-pulse ${isRTL ? 'ml-2' : 'mr-2'}`}></div>
            <span className={isRTL ? 'arabic-text' : ''}>{t('Phase 1', 'samaCompliance')} {t('Available', 'samaCompliance')}</span>
          </Badge>
        </div>
      </div>

      {/* Compliance Status Overview - Four Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {complianceCards.map((card) => (
          <Card 
            key={card.id} 
            className={`dashboard-card hover-lift smooth-transition relative overflow-hidden ${
              card.status === 'coming-soon' 
                ? 'opacity-70 bg-gradient-to-br from-gray-50 to-gray-100' 
                : 'bg-white hover:bg-saudi-50'
            }`}
          >
            {/* Coming Soon Overlay */}
            {card.status === 'coming-soon' && (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100/80 to-gray-50/80 z-10 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <Lock className="h-8 w-8 text-gray-400 mx-auto" />
                  <div className="space-y-1">
                    <Badge variant="outline" className="bg-gray-200 text-gray-600 border-gray-300">
                      {t('Coming Soon', 'samaCompliance')}
                    </Badge>
                    <p className={`text-sm font-medium text-gray-600 ${isRTL ? 'arabic-text' : ''}`}>
                      {t('Expected', 'samaCompliance')}: {card.comingSoonLabel}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <CardTitle className={`text-sm font-medium ${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
                {card.title}
              </CardTitle>
              <card.icon className="h-5 w-5 text-saudi-500" />
            </CardHeader>
            
            <CardContent className="space-y-3">
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                <div className="text-3xl font-bold text-gray-900 number-display">
                  {formatNumber(card.count)}
                </div>
                {card.trend && (
                  <div className="flex items-center gap-1">
                    {getTrendIcon(card.trend)}
                  </div>
                )}
              </div>
              
              {card.subtitle && (
                <p className={`text-sm text-muted-foreground ${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
                  {card.subtitle}
                </p>
              )}

              {card.percentage && (
                <div className="space-y-1">
                  <Progress value={card.percentage} className="h-2" />
                </div>
              )}

              <Button
                variant={card.status === 'coming-soon' ? "outline" : "default"}
                size="sm"
                className={`w-full ${
                  card.status === 'coming-soon' 
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed' 
                    : 'bg-saudi-500 hover:bg-saudi-600 text-white'
                } ${isRTL ? 'arabic-text' : ''}`}
                onClick={card.onClick}
                disabled={card.status === 'coming-soon'}
              >
                {card.buttonLabel}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feature Categories Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {featureCategories.map((category) => (
          <Card key={category.id} className="dashboard-card hover-lift">
            <CardHeader>
              <CardTitle className={`flex items-center gap-3 text-lg ${isRTL ? 'flex-row-reverse text-right arabic-text' : 'text-left'}`}>
                <category.icon className="h-6 w-6 text-saudi-600" />
                {category.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {category.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className={`p-3 border rounded-lg transition-all duration-200 ${
                      feature.status === 'coming-soon' 
                        ? 'bg-gray-50 border-gray-200 opacity-60' 
                        : 'bg-white border-gray-200 hover:border-saudi-300 hover:bg-saudi-50 cursor-pointer'
                    } ${feature.onClick ? 'hover:shadow-sm' : ''}`}
                    onClick={feature.status !== 'coming-soon' ? feature.onClick : undefined}
                  >
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
                        <feature.icon className={`h-4 w-4 ${
                          feature.status === 'coming-soon' ? 'text-gray-400' : 'text-saudi-600'
                        }`} />
                        <span className={`font-medium ${
                          feature.status === 'coming-soon' ? 'text-gray-500' : 'text-gray-800'
                        } ${isRTL ? 'arabic-text' : ''}`}>
                          {feature.name}
                        </span>
                      </div>
                      
                      <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        {feature.phase && (
                          <Badge variant="outline" className="text-xs px-2 py-0.5 bg-saudi-50 text-saudi-600 border-saudi-200">
                            {feature.phase}
                          </Badge>
                        )}
                        {getStatusBadge(feature.status, feature.phase, feature.expected)}
                      </div>
                    </div>

                    {/* Sub-features */}
                    {feature.subFeatures && (
                      <div className={`mt-3 pl-6 space-y-1 ${isRTL ? 'pr-6 pl-0' : ''}`}>
                        {feature.subFeatures.map((subFeature, subIndex) => (
                          <div key={subIndex} className={`flex items-center gap-2 text-sm ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                            {subFeature.available ? (
                              <CheckCircle className="h-3 w-3 text-saudi-500" />
                            ) : (
                              <Clock className="h-3 w-3 text-gray-400" />
                            )}
                            <span className={`${subFeature.available ? 'text-gray-700' : 'text-gray-500'} ${isRTL ? 'arabic-text' : ''}`}>
                              {subFeature.name}
                            </span>
                            {!subFeature.available && subFeature.expected && (
                              <Badge variant="outline" className="text-xs px-1.5 py-0.5 bg-gray-100 text-gray-500 border-gray-300">
                                {subFeature.expected}
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Coming Soon Features Get Special Treatment */}
                    {feature.status === 'coming-soon' && (
                      <div className={`mt-3 pt-3 border-t border-gray-200 ${isRTL ? 'text-right' : 'text-left'}`}>
                        <div className={`flex items-center justify-between text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <span className={`text-gray-500 ${isRTL ? 'arabic-text' : ''}`}>
                            {t('Expected', 'samaCompliance')}: {feature.expected}
                          </span>
                          <Button variant="ghost" size="sm" className={`text-xs h-6 ${isRTL ? 'arabic-text' : ''}`}>
                            {t('Notify Me', 'samaCompliance')}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}