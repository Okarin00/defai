import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Settings, 
  Users, 
  Globe, 
  DollarSign,
  Plug,
  Key,
  Bell,
  Shield,
  Download,
  Upload
} from 'lucide-react';

interface SettingsPageProps {
  navigate: (screen: string, data?: any) => void;
}

export function SettingsPage({ navigate }: SettingsPageProps) {
  const [organizationName, setOrganizationName] = useState('Saudi National Bank');
  const [timeZone, setTimeZone] = useState('Asia/Riyadh');
  const [language, setLanguage] = useState('ar');
  const [currency, setCurrency] = useState('SAR');

  const users = [
    {
      id: 1,
      name: 'Ahmed Al-Rashid',
      email: 'ahmed.rashid@snb.com',
      role: 'Senior Investigator',
      status: 'active',
      lastLogin: '2024-01-20 14:30:25'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@snb.com',
      role: 'Compliance Officer',
      status: 'active',
      lastLogin: '2024-01-20 10:15:30'
    },
    {
      id: 3,
      name: 'Mohammed Hassan',
      email: 'mohammed.hassan@snb.com',
      role: 'Analyst',
      status: 'inactive',
      lastLogin: '2024-01-19 16:45:20'
    }
  ];

  const integrations = [
    {
      name: 'Core Banking System',
      type: 'API',
      status: 'connected',
      lastSync: '2024-01-20 14:30:00',
      description: 'Real-time transaction data feed'
    },
    {
      name: 'SWIFT Network',
      type: 'API',
      status: 'connected',
      lastSync: '2024-01-20 14:25:00',
      description: 'International wire transfer monitoring'
    },
    {
      name: 'World-Check',
      type: 'API',
      status: 'connected',
      lastSync: '2024-01-20 08:00:00',
      description: 'AML screening and PEP database'
    },
    {
      name: 'Payment Gateway',
      type: 'Webhook',
      status: 'pending',
      lastSync: 'Never',
      description: 'Online payment transaction alerts'
    }
  ];

  const getStatusBadge = (status: string) => {
    const config = {
      active: { variant: 'success' as const, label: 'Active' },
      inactive: { variant: 'outline' as const, label: 'Inactive' },
      connected: { variant: 'success' as const, label: 'Connected' },
      pending: { variant: 'secondary' as const, label: 'Pending' },
      error: { variant: 'destructive' as const, label: 'Error' }
    };
    
    const { variant, label } = config[status as keyof typeof config];
    return <Badge variant={variant}>{label}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Settings</h1>
          <p className="text-muted-foreground">Manage system configuration and preferences</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export Configuration
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">
            <Settings className="h-4 w-4 mr-2" />
            General
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="h-4 w-4 mr-2" />
            Users & Roles
          </TabsTrigger>
          <TabsTrigger value="languages">
            <Globe className="h-4 w-4 mr-2" />
            Languages
          </TabsTrigger>
          <TabsTrigger value="currencies">
            <DollarSign className="h-4 w-4 mr-2" />
            Currencies
          </TabsTrigger>
          <TabsTrigger value="integrations">
            <Plug className="h-4 w-4 mr-2" />
            Integrations
          </TabsTrigger>
          <TabsTrigger value="api-keys">
            <Key className="h-4 w-4 mr-2" />
            API Keys
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Organization Settings</CardTitle>
                <CardDescription>Basic organization configuration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Organization Name</Label>
                    <Input
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Time Zone</Label>
                    <Select value={timeZone} onValueChange={setTimeZone}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Riyadh">Asia/Riyadh (GMT+3)</SelectItem>
                        <SelectItem value="Europe/London">Europe/London (GMT+0)</SelectItem>
                        <SelectItem value="America/New_York">America/New_York (GMT-5)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Organization Description</Label>
                  <Textarea
                    placeholder="Brief description of your organization..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Preferences</CardTitle>
                <CardDescription>Configure system-wide preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Real-time Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Send immediate notifications for high-priority alerts
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-assign Cases</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically assign new cases to available investigators
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Audit Logging</Label>
                    <p className="text-sm text-muted-foreground">
                      Log all user actions for compliance purposes
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Manage users and their roles</CardDescription>
                  </div>
                  <Button>
                    <Users className="h-4 w-4 mr-2" />
                    Add User
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{user.name}</span>
                          {getStatusBadge(user.status)}
                        </div>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Role: {user.role}</span>
                          <span>Last login: {new Date(user.lastLogin).toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm">
                          Reset Password
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Role Permissions</CardTitle>
                <CardDescription>Configure permissions for each role</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Administrator</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Full system access</li>
                        <li>• User management</li>
                        <li>• System configuration</li>
                        <li>• All case operations</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Senior Investigator</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Manage all cases</li>
                        <li>• Create scenarios</li>
                        <li>• View reports</li>
                        <li>• Escalate cases</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Analyst</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• View assigned cases</li>
                        <li>• Review alerts</li>
                        <li>• Add case notes</li>
                        <li>• Execute scenarios</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="languages">
          <Card>
            <CardHeader>
              <CardTitle>Language Settings</CardTitle>
              <CardDescription>Configure supported languages and localization</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Default Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ar">العربية (Arabic)</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Date Format</Label>
                  <Select defaultValue="dd/mm/yyyy">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dd/mm/yyyy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-medium">Supported Languages</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Switch defaultChecked />
                      <Label>Arabic (العربية)</Label>
                    </div>
                    <Badge variant="success">Primary</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Switch defaultChecked />
                      <Label>English</Label>
                    </div>
                    <Badge variant="outline">Secondary</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="currencies">
          <Card>
            <CardHeader>
              <CardTitle>Currency Settings</CardTitle>
              <CardDescription>Configure supported currencies and exchange rates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Primary Currency</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SAR">SAR - Saudi Riyal</SelectItem>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Number Format</Label>
                  <Select defaultValue="comma">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="comma">1,234.56</SelectItem>
                      <SelectItem value="space">1 234.56</SelectItem>
                      <SelectItem value="period">1.234,56</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Auto-update Exchange Rates</h4>
                  <Switch defaultChecked />
                </div>
                
                <div className="text-sm text-muted-foreground">
                  <p>Exchange rates last updated: 2024-01-20 08:00:00 GMT</p>
                  <p>Next update: 2024-01-21 08:00:00 GMT</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>System Integrations</CardTitle>
                  <CardDescription>Manage external system connections</CardDescription>
                </div>
                <Button>
                  <Plug className="h-4 w-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {integrations.map((integration, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{integration.name}</span>
                        {getStatusBadge(integration.status)}
                        <Badge variant="outline">{integration.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{integration.description}</p>
                      <p className="text-xs text-muted-foreground">
                        Last sync: {integration.lastSync}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Configure
                      </Button>
                      <Button variant="ghost" size="sm">
                        Test Connection
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api-keys">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>API Keys</CardTitle>
                  <CardDescription>Manage API keys for external integrations</CardDescription>
                </div>
                <Button>
                  <Key className="h-4 w-4 mr-2" />
                  Generate New Key
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-warning mt-0.5" />
                    <div>
                      <h4 className="font-medium text-warning">Security Notice</h4>
                      <p className="text-sm mt-1">
                        API keys provide access to sensitive fraud detection data. 
                        Keep them secure and rotate them regularly.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Production API Key</p>
                      <p className="text-sm text-muted-foreground font-mono">sk_prod_*********************abc123</p>
                      <p className="text-xs text-muted-foreground">Created: 2024-01-15 • Last used: 2024-01-20</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Rotate
                      </Button>
                      <Button variant="ghost" size="sm">
                        Revoke
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Development API Key</p>
                      <p className="text-sm text-muted-foreground font-mono">sk_test_*********************def456</p>
                      <p className="text-xs text-muted-foreground">Created: 2024-01-10 • Last used: 2024-01-19</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Rotate
                      </Button>
                      <Button variant="ghost" size="sm">
                        Revoke
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Actions */}
      <div className="flex justify-end gap-4">
        <Button variant="outline">
          Reset to Defaults
        </Button>
        <Button>
          Save Changes
        </Button>
      </div>
    </div>
  );
}