import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { 
  ArrowLeft, 
  FileText, 
  AlertTriangle, 
  MapPin, 
  Clock, 
  DollarSign,
  Smartphone,
  CreditCard,
  Globe,
  TrendingUp,
  Eye,
  MessageSquare,
  Download
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface AlertDetailProps {
  alert: any;
  navigate: (screen: string, data?: any) => void;
}

export function AlertDetail({ alert, navigate }: AlertDetailProps) {
  const [notes, setNotes] = useState('');

  if (!alert) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">No alert selected</p>
      </div>
    );
  }

  // Mock data for visualizations
  const transactionHistory = [
    { date: '2024-01-15', amount: 5000, location: 'Riyadh' },
    { date: '2024-01-16', amount: 8000, location: 'Riyadh' },
    { date: '2024-01-17', amount: 12000, location: 'Jeddah' },
    { date: '2024-01-18', amount: 25000, location: 'Dubai' },
    { date: '2024-01-19', amount: 45000, location: 'Dubai' },
    { date: '2024-01-20', amount: 75000, location: 'London' }
  ];

  const riskFactors = [
    { factor: 'Velocity Increase', weight: 35, score: 94, description: '400% increase in transaction velocity over 5 days' },
    { factor: 'Geographic Anomaly', weight: 25, score: 87, description: 'Transactions from 3 different countries in 24 hours' },
    { factor: 'Amount Deviation', weight: 20, score: 91, description: 'Transaction amount 500% above customer profile' },
    { factor: 'Time Pattern', weight: 15, score: 72, description: 'Transactions outside normal business hours' },
    { factor: 'Device Change', weight: 5, score: 45, description: 'New device used for transaction initiation' }
  ];

  const deviceInformation = {
    deviceId: 'DEV-789ABC123',
    deviceType: 'Mobile Phone',
    operatingSystem: 'iOS 17.2',
    browser: 'Safari 17.1',
    ipAddress: '192.168.1.105',
    location: 'London, UK',
    firstSeen: '2024-01-20 14:25:00',
    trustScore: 23,
    isVPN: true,
    isTor: false
  };

  const similarAlerts = [
    { id: 'ALT-2024-006', customer: 'Sarah Al-Qasimi', similarity: 89, status: 'Confirmed Fraud' },
    { id: 'ALT-2024-007', customer: 'Abdullah Rashid', similarity: 76, status: 'False Positive' },
    { id: 'ALT-2024-008', customer: 'Nadia Hassan', similarity: 84, status: 'Under Investigation' }
  ];

  const getPriorityBadge = (priority: string) => {
    const config = {
      high: { variant: 'destructive' as const, label: 'High Priority' },
      medium: { variant: 'secondary' as const, label: 'Medium Priority' },
      low: { variant: 'outline' as const, label: 'Low Priority' }
    };
    
    const priorityConfig = config[priority as keyof typeof config] || { variant: 'default' as const, label: `${priority} Priority` };
    const { variant, label } = priorityConfig;
    return <Badge variant={variant}>{label}</Badge>;
  };

  const getRiskScoreColor = (score: number) => {
    if (score >= 80) return 'text-destructive';
    if (score >= 60) return 'text-warning';
    return 'text-success';
  };

  const calculateOverallRisk = () => {
    return riskFactors.reduce((total, factor) => 
      total + (factor.score * factor.weight / 100), 0
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('alerts')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Alerts
          </Button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-semibold">{alert.id}</h1>
              {getPriorityBadge(alert.priority)}
            </div>
            <p className="text-muted-foreground">
              Created: {new Date(alert.createdAt).toLocaleString()} • {alert.scenario}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button 
            onClick={() => navigate('case-detail', { case: { ...alert, type: 'case' } })}
          >
            <FileText className="h-4 w-4 mr-2" />
            Create Case
          </Button>
        </div>
      </div>

      {/* Alert Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Score */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className={`text-4xl font-bold ${getRiskScoreColor(calculateOverallRisk())}`}>
                {Math.round(calculateOverallRisk())}
              </div>
              <Progress value={calculateOverallRisk()} className="h-3" />
              <p className="text-sm text-muted-foreground">
                Risk Score (0-100)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Customer Info */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="text-sm font-medium">Name</label>
              <p>{alert.customerName}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Customer ID</label>
              <p>{alert.customerId}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Account Type</label>
              <p>Premium Banking</p>
            </div>
            <div>
              <label className="text-sm font-medium">Customer Since</label>
              <p>2019-03-15</p>
            </div>
          </CardContent>
        </Card>

        {/* Transaction Details */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="text-sm font-medium">Amount</label>
              <p className="text-lg font-semibold">{alert.amount}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Type</label>
              <p>{alert.transactionType}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Source</label>
              <p>{alert.source}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Status</label>
              <Badge variant="outline">Processing</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analysis */}
      <Tabs defaultValue="explanation" className="space-y-4">
        <TabsList>
          <TabsTrigger value="explanation">Why This Alert?</TabsTrigger>
          <TabsTrigger value="factors">Risk Factors</TabsTrigger>
          <TabsTrigger value="history">Transaction History</TabsTrigger>
          <TabsTrigger value="device">Device Profile</TabsTrigger>
          <TabsTrigger value="similar">Similar Cases</TabsTrigger>
        </TabsList>

        <TabsContent value="explanation">
          <Card>
            <CardHeader>
              <CardTitle>Alert Explanation</CardTitle>
              <CardDescription>Understanding why this alert was triggered</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-destructive">High Risk Transaction Detected</h4>
                    <p className="text-sm mt-1">
                      This alert was triggered due to multiple anomalous patterns detected in the customer's recent transaction behavior.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Key Anomalies Detected:</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <TrendingUp className="h-5 w-5 text-warning mt-0.5" />
                    <div>
                      <h5 className="font-medium">Velocity Anomaly</h5>
                      <p className="text-sm text-muted-foreground">
                        400% increase in transaction volume over the last 5 days compared to 90-day average
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <MapPin className="h-5 w-5 text-warning mt-0.5" />
                    <div>
                      <h5 className="font-medium">Geographic Risk</h5>
                      <p className="text-sm text-muted-foreground">
                        Transactions initiated from London, UK - outside customer's normal geographic pattern
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <DollarSign className="h-5 w-5 text-warning mt-0.5" />
                    <div>
                      <h5 className="font-medium">Amount Deviation</h5>
                      <p className="text-sm text-muted-foreground">
                        Transaction amount significantly exceeds customer's typical spending pattern
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <Clock className="h-5 w-5 text-warning mt-0.5" />
                    <div>
                      <h5 className="font-medium">Timing Anomaly</h5>
                      <p className="text-sm text-muted-foreground">
                        Transaction occurred outside customer's normal active hours (2:30 AM local time)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-info/5 border border-info/20 rounded-lg p-4">
                  <h5 className="font-medium text-info mb-2">Recommendation</h5>
                  <p className="text-sm">
                    Immediate investigation recommended. Contact customer to verify transaction legitimacy 
                    and consider temporary account restrictions pending verification.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="factors">
          <Card>
            <CardHeader>
              <CardTitle>Risk Factor Analysis</CardTitle>
              <CardDescription>Detailed breakdown of contributing risk factors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {riskFactors.map((factor, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{factor.factor}</h4>
                        <p className="text-sm text-muted-foreground">{factor.description}</p>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-semibold ${getRiskScoreColor(factor.score)}`}>
                          {factor.score}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Weight: {factor.weight}%
                        </div>
                      </div>
                    </div>
                    <Progress value={factor.score} className="h-2" />
                    {index < riskFactors.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>Customer's recent transaction pattern</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={transactionHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`SAR ${Number(value).toLocaleString()}`, 'Amount']} />
                  <Line type="monotone" dataKey="amount" stroke="#243E36" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
              
              <div className="mt-4 space-y-2">
                <h4 className="font-medium">Recent Transactions</h4>
                {transactionHistory.slice(-5).map((tx, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{tx.location}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">SAR {tx.amount.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">{tx.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="device">
          <Card>
            <CardHeader>
              <CardTitle>Device & Location Analysis</CardTitle>
              <CardDescription>Information about the device used for this transaction</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Device Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Device ID</span>
                      <span className="font-mono text-sm">{deviceInformation.deviceId}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Type</span>
                      <span className="text-sm">{deviceInformation.deviceType}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">OS</span>
                      <span className="text-sm">{deviceInformation.operatingSystem}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Browser</span>
                      <span className="text-sm">{deviceInformation.browser}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">First Seen</span>
                      <span className="text-sm">{deviceInformation.firstSeen}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Trust & Security</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-muted-foreground">Trust Score</span>
                        <span className={`text-sm font-medium ${getRiskScoreColor(100 - deviceInformation.trustScore)}`}>
                          {deviceInformation.trustScore}/100
                        </span>
                      </div>
                      <Progress value={deviceInformation.trustScore} className="h-2" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">VPN Detected</span>
                      <Badge variant={deviceInformation.isVPN ? "destructive" : "success"}>
                        {deviceInformation.isVPN ? "Yes" : "No"}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Tor Network</span>
                      <Badge variant={deviceInformation.isTor ? "destructive" : "success"}>
                        {deviceInformation.isTor ? "Yes" : "No"}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">IP Address</span>
                      <span className="font-mono text-sm">{deviceInformation.ipAddress}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Location</span>
                      <span className="text-sm">{deviceInformation.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="similar">
          <Card>
            <CardHeader>
              <CardTitle>Similar Cases</CardTitle>
              <CardDescription>Previously encountered similar fraud patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {similarAlerts.map((similar, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{similar.id}</div>
                      <div className="text-sm text-muted-foreground">{similar.customer}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{similar.similarity}% Similar</div>
                      <Badge variant={
                        similar.status === 'Confirmed Fraud' ? 'destructive' :
                        similar.status === 'False Positive' ? 'success' : 'secondary'
                      }>
                        {similar.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Investigation Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Investigation Notes</CardTitle>
          <CardDescription>Add notes and observations about this alert</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              placeholder="Enter your investigation notes here..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
            />
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Notes will be automatically saved and shared with the case team
              </p>
              <Button variant="outline">
                <MessageSquare className="h-4 w-4 mr-2" />
                Save Notes
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}