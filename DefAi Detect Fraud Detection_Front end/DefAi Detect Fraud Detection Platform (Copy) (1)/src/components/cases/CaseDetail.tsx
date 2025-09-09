import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { 
  ArrowLeft, 
  Plus,
  Calendar,
  User,
  DollarSign,
  Clock,
  FileText,
  MessageSquare,
  Paperclip,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

interface CaseDetailProps {
  case: any;
  navigate: (screen: string, data?: any) => void;
}

export function CaseDetail({ case: caseData, navigate }: CaseDetailProps) {
  const [notes, setNotes] = useState('');
  const [lossAmount, setLossAmount] = useState('');

  if (!caseData) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">No case selected</p>
      </div>
    );
  }

  const timeline = [
    {
      id: 1,
      type: 'case_created',
      title: 'Case Created',
      description: 'Investigation case opened from high-priority alert',
      user: 'System',
      timestamp: '2024-01-20 14:30:25',
      icon: FileText
    },
    {
      id: 2,
      type: 'assigned',
      title: 'Case Assigned',
      description: `Assigned to ${caseData.assignedTo}`,
      user: 'Supervisor',
      timestamp: '2024-01-20 14:35:10',
      icon: User
    },
    {
      id: 3,
      type: 'note_added',
      title: 'Investigation Note Added',
      description: 'Initial review completed. Customer contacted for verification.',
      user: caseData.assignedTo,
      timestamp: '2024-01-20 15:20:45',
      icon: MessageSquare
    },
    {
      id: 4,
      type: 'status_change',
      title: 'Status Updated',
      description: 'Status changed from New to Investigating',
      user: caseData.assignedTo,
      timestamp: '2024-01-20 16:45:10',
      icon: TrendingUp
    }
  ];

  const attachments = [
    { id: 1, name: 'Transaction_Receipt_75000.pdf', size: '245 KB', type: 'pdf' },
    { id: 2, name: 'Customer_Communication.txt', size: '12 KB', type: 'text' },
    { id: 3, name: 'Bank_Statement_Extract.csv', size: '89 KB', type: 'csv' }
  ];

  const relatedAlerts = [
    {
      id: 'ALT-2024-001',
      scenario: 'Velocity Check',
      priority: 'high',
      riskScore: 94,
      status: 'linked'
    },
    {
      id: 'ALT-2024-015',
      scenario: 'Amount Anomaly',
      priority: 'high',
      riskScore: 89,
      status: 'linked'
    },
    {
      id: 'ALT-2024-023',
      scenario: 'Geolocation Risk',
      priority: 'medium',
      riskScore: 76,
      status: 'reviewing'
    }
  ];

  const getStatusBadge = (status: string) => {
    const config = {
      new: { variant: 'default' as const, label: 'New' },
      investigating: { variant: 'secondary' as const, label: 'Investigating' },
      reviewing: { variant: 'outline' as const, label: 'Reviewing' },
      escalated: { variant: 'destructive' as const, label: 'Escalated' },
      closed: { variant: 'success' as const, label: 'Closed' }
    };
    
    const statusConfig = config[status as keyof typeof config] || { variant: 'default' as const, label: status };
    const { variant, label } = statusConfig;
    return <Badge variant={variant}>{label}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const config = {
      high: { variant: 'destructive' as const, label: 'High' },
      medium: { variant: 'secondary' as const, label: 'Medium' },
      low: { variant: 'outline' as const, label: 'Low' }
    };
    
    const priorityConfig = config[priority as keyof typeof config] || { variant: 'default' as const, label: priority };
    const { variant, label } = priorityConfig;
    return <Badge variant={variant}>{label}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('cases')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Cases
          </Button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-semibold">{caseData.id}</h1>
              {getStatusBadge(caseData.status)}
              {getPriorityBadge(caseData.priority)}
            </div>
            <p className="text-muted-foreground">{caseData.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            Escalate
          </Button>
          <Button>
            Close Case
          </Button>
        </div>
      </div>

      {/* Case Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Customer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="font-medium">{caseData.customerName}</p>
              <p className="text-sm text-muted-foreground">{caseData.customerId}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Assigned To</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{caseData.assignedTo}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Potential Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              <span className="font-semibold text-lg">{caseData.potentialLoss}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Days Open</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="font-semibold text-lg">{caseData.daysOpen} days</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed View */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="alerts">Related Alerts</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="attachments">Attachments</TabsTrigger>
          <TabsTrigger value="loss-tracking">Loss Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Case Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Case ID</Label>
                    <p className="font-medium">{caseData.id}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Priority</Label>
                    <div className="mt-1">{getPriorityBadge(caseData.priority)}</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Status</Label>
                    <div className="mt-1">{getStatusBadge(caseData.status)}</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Created</Label>
                    <p className="text-sm">{new Date(caseData.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <Label className="text-sm text-muted-foreground">Description</Label>
                  <p className="mt-1">{caseData.title}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Investigation Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-info/5 border border-info/20 rounded-lg p-4">
                    <h4 className="font-medium text-info mb-2">Current Status</h4>
                    <p className="text-sm">
                      Investigation is ongoing. Customer has been contacted and transaction details are being verified. 
                      Awaiting response from customer's bank regarding transaction authorization.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label className="text-muted-foreground">Next Action</Label>
                      <p>Follow up with customer</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Due Date</Label>
                      <p>2024-01-21</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle>Related Alerts ({relatedAlerts.length})</CardTitle>
              <CardDescription>Alerts linked to this investigation case</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {relatedAlerts.map((alert, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{alert.id}</span>
                        <Badge variant="outline">{alert.scenario}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Risk Score: {alert.riskScore}</span>
                        <span>Status: {alert.status}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getPriorityBadge(alert.priority)}
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => navigate('alert-detail', { alert })}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle>Case Timeline</CardTitle>
              <CardDescription>Activity history for this case</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {timeline.map((event, index) => (
                  <div key={event.id} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent">
                        <event.icon className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{event.title}</h4>
                        <span className="text-sm text-muted-foreground">
                          {new Date(event.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                      <p className="text-xs text-muted-foreground">by {event.user}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes">
          <Card>
            <CardHeader>
              <CardTitle>Investigation Notes</CardTitle>
              <CardDescription>Add notes and observations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Add New Note</Label>
                  <Textarea
                    placeholder="Enter your investigation notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                  />
                  <Button>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Add Note
                  </Button>
                </div>
                
                <Separator />
                
                <div className="space-y-4">
                  <h4 className="font-medium">Previous Notes</h4>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{caseData.assignedTo}</span>
                        <span className="text-xs text-muted-foreground">2024-01-20 15:20:45</span>
                      </div>
                      <p className="text-sm">
                        Customer contacted via phone. Confirmed they did initiate the transaction but from London 
                        while on business trip. Transaction appears legitimate but will verify with documentation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attachments">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Attachments</CardTitle>
                  <CardDescription>Documents and evidence for this case</CardDescription>
                </div>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Upload
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {attachments.map((attachment) => (
                  <div key={attachment.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Paperclip className="h-4 w-4" />
                      <div>
                        <p className="font-medium text-sm">{attachment.name}</p>
                        <p className="text-xs text-muted-foreground">{attachment.size}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="loss-tracking">
          <Card>
            <CardHeader>
              <CardTitle>Loss Tracking</CardTitle>
              <CardDescription>Track confirmed and potential losses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Potential Loss Amount</Label>
                      <Input
                        placeholder="Enter amount (SAR)"
                        value={lossAmount}
                        onChange={(e) => setLossAmount(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Loss Category</Label>
                      <select className="w-full p-2 border rounded-md">
                        <option>Transaction Fraud</option>
                        <option>Account Takeover</option>
                        <option>Identity Theft</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                      <h4 className="font-medium text-destructive mb-2">Potential Loss</h4>
                      <p className="text-2xl font-bold">{caseData.potentialLoss}</p>
                    </div>
                    
                    <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                      <h4 className="font-medium text-success mb-2">Amount Recovered</h4>
                      <p className="text-2xl font-bold">SAR 0</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}