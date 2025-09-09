import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Target, 
  Plus,
  Activity,
  TrendingUp,
  Settings,
  Play,
  Pause
} from 'lucide-react';

interface ScenarioBuilderProps {
  navigate: (screen: string, data?: any) => void;
  isRTL: boolean;
  t: (key: string, section?: string) => string;
  formatNumber: (num: number) => string;
  formatCurrency: (amount: number) => string;
}

export function ScenarioBuilder({ navigate, isRTL, t, formatNumber }: ScenarioBuilderProps) {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);

  // Mock scenarios data
  const mockScenarios = [
    {
      id: 'velocity-check',
      name: 'Velocity Check',
      description: 'Detects unusual transaction velocity patterns',
      status: 'Active',
      alertCount: 245,
      accuracy: 76.3,
      isActive: true,
      lastModified: new Date('2024-01-15T10:30:00'),
      metrics: {
        fired: 245,
        trueFraud: 187,
        falsePositive: 58,
        accuracy: 76.3
      }
    },
    {
      id: 'geolocation-anomaly',
      name: 'Geolocation Anomaly',
      description: 'Identifies transactions from unusual locations',
      status: 'Active',
      alertCount: 128,
      accuracy: 76.6,
      isActive: true,
      lastModified: new Date('2024-01-14T15:20:00'),
      metrics: {
        fired: 128,
        trueFraud: 98,
        falsePositive: 30,
        accuracy: 76.6
      }
    },
    {
      id: 'amount-anomaly',
      name: 'Amount Anomaly',
      description: 'Flags transactions with unusual amounts',
      status: 'Draft',
      alertCount: 89,
      accuracy: 80.9,
      isActive: false,
      lastModified: new Date('2024-01-12T09:15:00'),
      metrics: {
        fired: 89,
        trueFraud: 72,
        falsePositive: 17,
        accuracy: 80.9
      }
    }
  ];

  const getStatusBadge = (status: string, isActive: boolean) => {
    if (status === 'Active' && isActive) {
      return (
        <Badge className="bg-saudi-100 text-saudi-700 border-saudi-200">
          <div className={`w-2 h-2 bg-saudi-500 rounded-full animate-pulse ${isRTL ? 'ml-2' : 'mr-2'}`}></div>
          <span className={isRTL ? 'arabic-text' : ''}>{t('Active', 'statusLabels')}</span>
        </Badge>
      );
    } else if (status === 'Draft') {
      return (
        <Badge variant="outline" className="bg-warning-100 text-warning-700 border-warning-200">
          <span className={isRTL ? 'arabic-text' : ''}>{t('Draft', 'statusLabels')}</span>
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className={isRTL ? 'arabic-text' : ''}>
        {t(status, 'statusLabels')}
      </Badge>
    );
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 75) return 'text-saudi-600';
    if (accuracy >= 60) return 'text-warning-600';
    return 'text-error-600';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <h1 className={`text-3xl font-bold text-gray-800 mb-2 ${isRTL ? 'arabic-text' : ''}`}>
            {t('Scenario Builder', 'pageHeaders')}
          </h1>
          <p className={`text-muted-foreground ${isRTL ? 'arabic-text' : ''}`}>
            {t('Create and manage fraud detection scenarios', 'pageHeaders')}
          </p>
        </div>
        <Button className={`bg-saudi-500 hover:bg-saudi-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
          <span className={isRTL ? 'arabic-text' : ''}>{t('New Scenario')}</span>
        </Button>
      </div>

      <div className={`grid grid-cols-1 xl:grid-cols-3 gap-6 ${isRTL ? 'rtl' : ''}`}>
        {/* Scenario Selection */}
        <div className="xl:col-span-1">
          <Card className="dashboard-card h-fit">
            <CardHeader className="text-center py-12">
              <div className="mx-auto w-16 h-16 bg-saudi-100 rounded-full flex items-center justify-center mb-4">
                <Target className="h-8 w-8 text-saudi-600" />
              </div>
              <CardTitle className={`text-xl ${isRTL ? 'arabic-text' : ''}`}>
                {t('Select a Scenario', 'controls')}
              </CardTitle>
              <CardDescription className={`${isRTL ? 'arabic-text' : ''}`}>
                {t('Choose a scenario from the list to edit, or create a new one', 'controls')}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Scenarios List */}
        <div className="xl:col-span-2">
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle className={`text-xl ${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
                {t('Scenarios', 'navigation')}
              </CardTitle>
              <CardDescription className={`${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
                {t('Existing fraud detection scenarios', 'pageHeaders')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockScenarios.map((scenario) => (
                  <div
                    key={scenario.id}
                    className={`scenario-card p-6 border rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedScenario === scenario.id 
                        ? 'border-saudi-400 bg-saudi-50 shadow-md' 
                        : 'border-gray-200 hover:border-saudi-300 hover:bg-saudi-50'
                    } ${isRTL ? 'text-right' : 'text-left'}`}
                    onClick={() => setSelectedScenario(scenario.id)}
                  >
                    <div className={`flex items-start justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="flex-1 space-y-3">
                        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                          {getStatusBadge(scenario.status, scenario.isActive)}
                          <h3 className={`font-semibold text-lg text-saudi-800 ${isRTL ? 'arabic-text' : ''}`}>
                            {t(scenario.name, 'scenarios')}
                          </h3>
                        </div>
                        
                        <p className={`text-gray-600 ${isRTL ? 'arabic-text' : ''}`}>
                          {t(scenario.description, 'scenarios')}
                        </p>
                        
                        {/* Scenario Metrics */}
                        <div className={`grid grid-cols-2 gap-4 mt-4 ${isRTL ? 'rtl' : ''}`}>
                          <div className={`scenario-metric ${isRTL ? 'text-right' : 'text-left'}`}>
                            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                              <span className={`text-2xl font-bold text-saudi-700 number-display`}>
                                {formatNumber(scenario.alertCount)}
                              </span>
                              <span className={`text-sm text-gray-500 ${isRTL ? 'arabic-text' : ''}`}>
                                {t('alerts', 'controls')}
                              </span>
                            </div>
                          </div>
                          
                          <div className={`scenario-metric ${isRTL ? 'text-right' : 'text-left'}`}>
                            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                              <span className={`text-2xl font-bold number-display ${getAccuracyColor(scenario.accuracy)}`}>
                                {formatNumber(scenario.accuracy)}%
                              </span>
                              <span className={`text-sm text-gray-500 ${isRTL ? 'arabic-text' : ''}`}>
                                {t('accuracy', 'controls')}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Performance Bar */}
                        <div className="space-y-2">
                          <div className={`flex justify-between text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <span className={`text-gray-600 ${isRTL ? 'arabic-text' : ''}`}>
                              {isRTL ? 'احتيال صحيح' : 'True Fraud'}: {formatNumber(scenario.metrics.trueFraud)}
                            </span>
                            <span className={`text-gray-600 ${isRTL ? 'arabic-text' : ''}`}>
                              {isRTL ? 'إيجابية خاطئة' : 'False Positive'}: {formatNumber(scenario.metrics.falsePositive)}
                            </span>
                          </div>
                          <Progress 
                            value={(scenario.metrics.trueFraud / scenario.metrics.fired) * 100} 
                            className="h-2"
                          />
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        {scenario.isActive ? (
                          <Button variant="outline" size="sm" className="hover:bg-warning-50">
                            <Pause className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button variant="outline" size="sm" className="hover:bg-saudi-50">
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="outline" size="sm" className="hover:bg-gray-50">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Performance Indicators */}
                    {selectedScenario === scenario.id && (
                      <div className={`mt-6 pt-4 border-t border-gray-200 ${isRTL ? 'rtl' : ''}`}>
                        <div className={`grid grid-cols-3 gap-4 ${isRTL ? 'rtl' : ''}`}>
                          <div className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}>
                            <div className="flex items-center justify-center w-12 h-12 bg-saudi-100 rounded-full mx-auto mb-2">
                              <Activity className="h-6 w-6 text-saudi-600" />
                            </div>
                            <div className="text-lg font-bold text-saudi-700 number-display">
                              {formatNumber(scenario.metrics.fired)}
                            </div>
                            <div className={`text-sm text-gray-500 ${isRTL ? 'arabic-text' : ''}`}>
                              {isRTL ? 'مُطلقة' : 'Fired'}
                            </div>
                          </div>
                          
                          <div className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}>
                            <div className="flex items-center justify-center w-12 h-12 bg-saudi-100 rounded-full mx-auto mb-2">
                              <TrendingUp className="h-6 w-6 text-saudi-600" />
                            </div>
                            <div className="text-lg font-bold text-saudi-700 number-display">
                              {formatNumber(scenario.metrics.trueFraud)}
                            </div>
                            <div className={`text-sm text-gray-500 ${isRTL ? 'arabic-text' : ''}`}>
                              {isRTL ? 'احتيال صحيح' : 'True Fraud'}
                            </div>
                          </div>
                          
                          <div className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}>
                            <div className="flex items-center justify-center w-12 h-12 bg-warning-100 rounded-full mx-auto mb-2">
                              <Target className="h-6 w-6 text-warning-600" />
                            </div>
                            <div className="text-lg font-bold text-warning-700 number-display">
                              {formatNumber(scenario.metrics.falsePositive)}
                            </div>
                            <div className={`text-sm text-gray-500 ${isRTL ? 'arabic-text' : ''}`}>
                              {isRTL ? 'إيجابية خاطئة' : 'False Positive'}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}