import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { 
  Search, 
  TrendingUp, 
  TrendingDown,
  MapPin,
  Clock,
  CreditCard,
  Smartphone,
  AlertTriangle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface BehavioralProfileProps {
  navigate: (screen: string, data?: any) => void;
}

export function BehavioralProfile({ navigate }: BehavioralProfileProps) {
  // Mock data for behavioral analysis
  const velocityData = [
    { date: '2024-01-01', transactions: 3, amount: 15000 },
    { date: '2024-01-02', transactions: 2, amount: 8000 },
    { date: '2024-01-03', transactions: 4, amount: 22000 },
    { date: '2024-01-04', transactions: 1, amount: 5000 },
    { date: '2024-01-05', transactions: 6, amount: 45000 },
    { date: '2024-01-06', transactions: 8, amount: 78000 }
  ];

  const timePatterns = [
    { hour: '00-06', transactions: 2 },
    { hour: '06-12', transactions: 45 },
    { hour: '12-18', transactions: 78 },
    { hour: '18-24', transactions: 34 }
  ];

  const locationData = [
    { location: 'Riyadh', count: 89, color: '#243E36' },
    { location: 'Jeddah', count: 23, color: '#7CA982' },
    { location: 'Dubai', count: 12, color: '#6B8CAE' },
    { location: 'London', count: 3, color: '#E4B363' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Behavioral Profile</h1>
          <p className="text-muted-foreground">Customer transaction behavior analysis</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search customer..." className="pl-10 w-64" />
          </div>
        </div>
      </div>

      {/* Customer Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Customer: أحمد محمد الأحمد (CUS-789123)</CardTitle>
          <CardDescription>Behavioral analysis for the selected customer</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold">127</p>
              <p className="text-sm text-muted-foreground">Total Transactions</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">SAR 245K</p>
              <p className="text-sm text-muted-foreground">Total Volume</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">18 months</p>
              <p className="text-sm text-muted-foreground">Customer Since</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-success">Low Risk</p>
              <p className="text-sm text-muted-foreground">Risk Category</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Velocity Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Transaction Velocity</CardTitle>
            <CardDescription>Daily transaction patterns over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={velocityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Bar yAxisId="left" dataKey="transactions" fill="#7CA982" name="Transactions" />
                <Line yAxisId="right" type="monotone" dataKey="amount" stroke="#243E36" name="Amount (SAR)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Time Patterns</CardTitle>
            <CardDescription>Transaction distribution by time of day</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timePatterns}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="transactions" fill="#243E36" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Geographic & Channel Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Geographic Distribution</CardTitle>
            <CardDescription>Transaction locations and frequency</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={locationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {locationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Anomaly Indicators</CardTitle>
            <CardDescription>Recent behavioral anomalies detected</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 border border-warning rounded-lg">
                <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <h4 className="font-medium text-warning">Velocity Increase</h4>
                  <p className="text-sm text-muted-foreground">
                    400% increase in transaction frequency over last 5 days
                  </p>
                  <span className="text-xs text-muted-foreground">Detected: 2 hours ago</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 border border-info rounded-lg">
                <MapPin className="h-5 w-5 text-info mt-0.5" />
                <div>
                  <h4 className="font-medium text-info">New Location</h4>
                  <p className="text-sm text-muted-foreground">
                    First transaction from London, UK detected
                  </p>
                  <span className="text-xs text-muted-foreground">Detected: 3 hours ago</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 border border-warning rounded-lg">
                <Clock className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <h4 className="font-medium text-warning">Time Pattern Change</h4>
                  <p className="text-sm text-muted-foreground">
                    Transactions outside normal business hours
                  </p>
                  <span className="text-xs text-muted-foreground">Detected: 1 hour ago</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Device & Channel Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Device & Channel Preferences</CardTitle>
          <CardDescription>Customer's preferred devices and transaction channels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium mb-3">Primary Devices</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    <span className="text-sm">Mobile App</span>
                  </div>
                  <span className="text-sm font-medium">68%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    <span className="text-sm">Physical Card</span>
                  </div>
                  <span className="text-sm font-medium">24%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">Web Browser</span>
                  </div>
                  <span className="text-sm font-medium">8%</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Transaction Types</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Online Payments</span>
                  <span className="text-sm font-medium">45%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">ATM Withdrawals</span>
                  <span className="text-sm font-medium">30%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Wire Transfers</span>
                  <span className="text-sm font-medium">25%</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Risk Indicators</h4>
              <div className="space-y-2">
                <Badge variant="success">Consistent Patterns</Badge>
                <Badge variant="outline">Known Devices</Badge>
                <Badge variant="warning">New Location Activity</Badge>
                <Badge variant="secondary">High Velocity</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}