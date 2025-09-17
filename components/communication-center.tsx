"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { toast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Mail,
  MessageSquare,
  Phone,
  Send,
  Plus,
  Search,
  Filter,
  Clock,
  AlertCircle,
  Users,
  BarChart3,
  Settings,
  Copy,
  Edit,
  Trash2,
  Play,
  Pause,
  Eye,
  TrendingUp,
  Zap,
  Save,
} from "lucide-react"

// Mock data for communications
const messageTemplates = [
  {
    id: 1,
    name: "Welcome New Alumni",
    type: "Email",
    subject: "Welcome to the Alumni Network!",
    content: "Dear [Name], Welcome to our vibrant alumni community...",
    category: "Onboarding",
    lastUsed: "2024-01-20",
    usage: 45,
    performance: { openRate: 78, clickRate: 12, responseRate: 8 },
  },
  {
    id: 2,
    name: "Donation Thank You",
    type: "Email",
    subject: "Thank you for your generous support",
    content: "Dear [Name], Your donation of $[Amount] will make a real difference...",
    category: "Gratitude",
    lastUsed: "2024-01-22",
    usage: 234,
    performance: { openRate: 85, clickRate: 15, responseRate: 12 },
  },
  {
    id: 3,
    name: "Event Invitation",
    type: "SMS",
    subject: "",
    content: "Hi [Name]! Join us for the Alumni Networking Event on [Date]. RSVP: [Link]",
    category: "Events",
    lastUsed: "2024-01-18",
    usage: 156,
    performance: { openRate: 95, clickRate: 25, responseRate: 18 },
  },
  {
    id: 4,
    name: "LinkedIn Connection",
    type: "LinkedIn",
    subject: "",
    content: "Hi [Name], I'd love to connect and discuss opportunities for collaboration...",
    category: "Networking",
    lastUsed: "2024-01-15",
    usage: 89,
    performance: { openRate: 68, clickRate: 22, responseRate: 15 },
  },
]

const communicationHistory = [
  {
    id: 1,
    campaign: "Annual Scholarship Fund",
    type: "Email",
    recipients: 2500,
    sent: "2024-01-20 10:00 AM",
    status: "Completed",
    opened: 1875,
    clicked: 563,
    responded: 234,
    channel: "Email",
  },
  {
    id: 2,
    campaign: "Event Reminder",
    type: "SMS",
    recipients: 450,
    sent: "2024-01-19 2:00 PM",
    status: "Completed",
    opened: 428,
    clicked: 156,
    responded: 89,
    channel: "SMS",
  },
  {
    id: 3,
    campaign: "Mentorship Outreach",
    type: "LinkedIn",
    recipients: 200,
    sent: "2024-01-18 9:00 AM",
    status: "In Progress",
    opened: 134,
    clicked: 45,
    responded: 23,
    channel: "LinkedIn",
  },
  {
    id: 4,
    campaign: "Follow-up Call",
    type: "Phone",
    recipients: 50,
    sent: "2024-01-17 11:00 AM",
    status: "Scheduled",
    opened: 0,
    clicked: 0,
    responded: 12,
    channel: "Phone",
  },
]

const automationRules = [
  {
    id: 1,
    name: "New Donor Welcome Series",
    trigger: "First donation made",
    actions: [
      { delay: "Immediate", channel: "Email", template: "Thank You Email" },
      { delay: "3 days", channel: "Email", template: "Impact Story" },
      { delay: "1 week", channel: "SMS", template: "Community Invitation" },
    ],
    status: "Active",
    triggered: 45,
  },
  {
    id: 2,
    name: "Event Follow-up Sequence",
    trigger: "Event attendance",
    actions: [
      { delay: "1 day", channel: "Email", template: "Thank You for Attending" },
      { delay: "1 week", channel: "LinkedIn", template: "Connection Request" },
    ],
    status: "Active",
    triggered: 123,
  },
  {
    id: 3,
    name: "Lapsed Donor Re-engagement",
    trigger: "No donation in 12 months",
    actions: [
      { delay: "Immediate", channel: "Email", template: "We Miss You" },
      { delay: "2 weeks", channel: "Phone", template: "Personal Outreach" },
    ],
    status: "Paused",
    triggered: 67,
  },
]

const channelStats = [
  {
    channel: "Email",
    icon: Mail,
    sent: 15420,
    delivered: 14876,
    opened: 11234,
    clicked: 2456,
    responded: 1234,
    cost: "$234.50",
    roi: "450%",
  },
  {
    channel: "SMS",
    icon: MessageSquare,
    sent: 5670,
    delivered: 5598,
    opened: 5234,
    clicked: 1456,
    responded: 789,
    cost: "$567.80",
    roi: "320%",
  },
  {
    channel: "LinkedIn",
    icon: Users,
    sent: 2340,
    delivered: 2298,
    opened: 1567,
    clicked: 456,
    responded: 234,
    cost: "$123.40",
    roi: "280%",
  },
  {
    channel: "Phone",
    icon: Phone,
    sent: 890,
    delivered: 890,
    opened: 0,
    clicked: 0,
    responded: 345,
    cost: "$890.00",
    roi: "520%",
  },
]

const statusColors = {
  Completed: "bg-green-100 text-green-800",
  "In Progress": "bg-blue-100 text-blue-800",
  Scheduled: "bg-yellow-100 text-yellow-800",
  Failed: "bg-red-100 text-red-800",
  Draft: "bg-gray-100 text-gray-800",
}

export function CommunicationCenter() {
  const [selectedChannel, setSelectedChannel] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [showComposeDialog, setShowComposeDialog] = useState(false)
  const [showIntegrationsDialog, setShowIntegrationsDialog] = useState(false)

  const filteredHistory = communicationHistory.filter((item) => {
    const matchesSearch =
      item.campaign.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesChannel = selectedChannel === "all" || item.channel === selectedChannel
    return matchesSearch && matchesChannel
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Communication Center</h1>
          <p className="text-muted-foreground">Multi-channel messaging and automated communication workflows</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={showIntegrationsDialog} onOpenChange={setShowIntegrationsDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Integrations
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Communication Integrations</DialogTitle>
                <DialogDescription>Manage your communication channel integrations and settings</DialogDescription>
              </DialogHeader>
              <IntegrationsPanel />
            </DialogContent>
          </Dialog>
          <Dialog open={showComposeDialog} onOpenChange={setShowComposeDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Compose Message
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Compose New Message</DialogTitle>
                <DialogDescription>Create and send personalized messages across multiple channels</DialogDescription>
              </DialogHeader>
              <ComposeMessageForm onClose={() => setShowComposeDialog(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Channel Performance Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {channelStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.channel}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.sent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">messages sent</p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <div className="text-muted-foreground">Open Rate</div>
                  <div className="font-medium">{Math.round((stat.opened / stat.sent) * 100)}%</div>
                </div>
                <div>
                  <div className="text-muted-foreground">ROI</div>
                  <div className="font-medium text-green-600">{stat.roi}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="history" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="history">Message History</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="automation">Automation</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="history" className="space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Communication History</CardTitle>
              <CardDescription>Track all sent messages and their performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-1 items-center gap-2">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search campaigns..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedChannel} onValueChange={setSelectedChannel}>
                    <SelectTrigger className="w-48">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Filter by channel" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Channels</SelectItem>
                      <SelectItem value="Email">Email</SelectItem>
                      <SelectItem value="SMS">SMS</SelectItem>
                      <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                      <SelectItem value="Phone">Phone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="text-sm text-muted-foreground">
                  Showing {filteredHistory.length} of {communicationHistory.length} messages
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Message History List */}
          <div className="grid gap-4">
            {filteredHistory.map((message) => (
              <Card key={message.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-lg">{message.campaign}</h3>
                        <Badge className={statusColors[message.status]}>{message.status}</Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                          {message.channel === "Email" && <Mail className="h-3 w-3" />}
                          {message.channel === "SMS" && <MessageSquare className="h-3 w-3" />}
                          {message.channel === "LinkedIn" && <Users className="h-3 w-3" />}
                          {message.channel === "Phone" && <Phone className="h-3 w-3" />}
                          {message.channel}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground">Recipients</div>
                          <div className="font-semibold">{message.recipients.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Opened</div>
                          <div className="font-semibold">{message.opened.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">
                            {Math.round((message.opened / message.recipients) * 100)}%
                          </div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Clicked</div>
                          <div className="font-semibold">{message.clicked.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">
                            {Math.round((message.clicked / message.opened) * 100)}%
                          </div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Responded</div>
                          <div className="font-semibold">{message.responded.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">
                            {Math.round((message.responded / message.recipients) * 100)}%
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>Sent {message.sent}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Copy className="mr-2 h-4 w-4" />
                        Clone
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Message Templates</h2>
              <p className="text-sm text-muted-foreground">Pre-built templates for common communications</p>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Template
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {messageTemplates.map((template) => (
              <Card key={template.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="flex items-center gap-1">
                        {template.type === "Email" && <Mail className="h-3 w-3" />}
                        {template.type === "SMS" && <MessageSquare className="h-3 w-3" />}
                        {template.type === "LinkedIn" && <Users className="h-3 w-3" />}
                        {template.type}
                      </Badge>
                      <Badge variant="secondary">{template.category}</Badge>
                    </div>
                  </div>
                  {template.subject && <CardDescription>Subject: {template.subject}</CardDescription>}
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm text-muted-foreground line-clamp-3">{template.content}</div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div className="text-muted-foreground">Open Rate</div>
                      <div className="font-medium">{template.performance.openRate}%</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Click Rate</div>
                      <div className="font-medium">{template.performance.clickRate}%</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Response Rate</div>
                      <div className="font-medium">{template.performance.responseRate}%</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Used {template.usage} times</span>
                    <span>Last used {template.lastUsed}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Edit className="mr-2 h-3 w-3" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Copy className="mr-2 h-3 w-3" />
                      Use
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Automation Rules</h2>
              <p className="text-sm text-muted-foreground">Automated communication workflows and follow-ups</p>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Automation
            </Button>
          </div>

          <div className="grid gap-4">
            {automationRules.map((rule) => (
              <Card key={rule.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{rule.name}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant={rule.status === "Active" ? "default" : "secondary"}>{rule.status}</Badge>
                      <Button variant="outline" size="sm">
                        {rule.status === "Active" ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      </Button>
                    </div>
                  </div>
                  <CardDescription>Trigger: {rule.trigger}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Automation Sequence:</div>
                    {rule.actions.map((action, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="flex items-center gap-1">
                              {action.channel === "Email" && <Mail className="h-3 w-3" />}
                              {action.channel === "SMS" && <MessageSquare className="h-3 w-3" />}
                              {action.channel === "LinkedIn" && <Users className="h-3 w-3" />}
                              {action.channel === "Phone" && <Phone className="h-3 w-3" />}
                              {action.channel}
                            </Badge>
                            <span className="text-sm font-medium">{action.template}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">Delay: {action.delay}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">Triggered {rule.triggered} times this month</div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <Edit className="mr-2 h-3 w-3" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <BarChart3 className="mr-2 h-3 w-3" />
                        Analytics
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold">Communication Analytics</h2>
            <p className="text-sm text-muted-foreground">Performance insights across all communication channels</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Channel Performance Comparison</CardTitle>
                <CardDescription>Response rates by communication channel</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {channelStats.map((stat, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <stat.icon className="h-4 w-4" />
                          <span className="font-medium">{stat.channel}</span>
                        </div>
                        <span className="text-sm font-medium">{Math.round((stat.responded / stat.sent) * 100)}%</span>
                      </div>
                      <Progress value={(stat.responded / stat.sent) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>AI Optimization Insights</CardTitle>
                <CardDescription>Machine learning recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                    <Zap className="h-5 w-5 text-accent mt-0.5" />
                    <div>
                      <div className="font-medium">Best Send Time</div>
                      <div className="text-sm text-muted-foreground">Tuesday 2:00 PM shows 23% higher open rates</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                    <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium">Subject Line Optimization</div>
                      <div className="text-sm text-muted-foreground">Personal subject lines increase opens by 18%</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <div className="font-medium">Channel Recommendation</div>
                      <div className="text-sm text-muted-foreground">
                        SMS shows better engagement for event reminders
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Communication Trends</CardTitle>
              <CardDescription>Message volume and engagement over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 border rounded-lg">
                  <div className="text-2xl font-bold">24,320</div>
                  <div className="text-sm text-muted-foreground">Total Messages</div>
                  <div className="text-xs text-green-600">+12% vs last month</div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="text-2xl font-bold">18,567</div>
                  <div className="text-sm text-muted-foreground">Delivered</div>
                  <div className="text-xs text-green-600">+8% vs last month</div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="text-2xl font-bold">13,234</div>
                  <div className="text-sm text-muted-foreground">Opened</div>
                  <div className="text-xs text-green-600">+15% vs last month</div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="text-2xl font-bold">2,456</div>
                  <div className="text-sm text-muted-foreground">Responded</div>
                  <div className="text-xs text-green-600">+22% vs last month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function IntegrationsPanel() {
  const [integrations, setIntegrations] = useState([
    { name: "Email (SMTP)", status: "Connected", provider: "SendGrid", lastSync: "2 hours ago" },
    { name: "SMS", status: "Connected", provider: "Twilio", lastSync: "1 hour ago" },
    { name: "LinkedIn", status: "Disconnected", provider: "LinkedIn API", lastSync: "Never" },
    { name: "WhatsApp", status: "Pending", provider: "WhatsApp Business", lastSync: "Pending" },
  ])

  const handleConnect = (integrationName: string) => {
    setIntegrations((prev) =>
      prev.map((integration) =>
        integration.name === integrationName
          ? { ...integration, status: "Connected", lastSync: "Just now" }
          : integration,
      ),
    )
    toast({
      title: "Integration Connected",
      description: `${integrationName} has been successfully connected.`,
    })
  }

  return (
    <div className="space-y-4">
      {integrations.map((integration, index) => (
        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
          <div className="space-y-1">
            <div className="font-medium">{integration.name}</div>
            <div className="text-sm text-muted-foreground">Provider: {integration.provider}</div>
            <div className="text-xs text-muted-foreground">Last sync: {integration.lastSync}</div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={
                integration.status === "Connected"
                  ? "default"
                  : integration.status === "Pending"
                    ? "secondary"
                    : "destructive"
              }
            >
              {integration.status}
            </Badge>
            {integration.status !== "Connected" && (
              <Button size="sm" onClick={() => handleConnect(integration.name)}>
                Connect
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function ComposeMessageForm({ onClose }) {
  const [formData, setFormData] = useState({
    channel: "",
    recipients: "",
    subject: "",
    message: "",
    template: "",
    scheduledSend: false,
    sendTime: "",
  })
  const [isSending, setIsSending] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleSendMessage = async () => {
    if (!formData.channel || !formData.recipients || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields before sending.",
        variant: "destructive",
      })
      return
    }

    setIsSending(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSending(false)

    toast({
      title: "Message Sent Successfully!",
      description: `Your ${formData.channel.toLowerCase()} message has been sent to ${formData.recipients}.`,
    })

    onClose()
  }

  const handleSaveDraft = async () => {
    if (!formData.message) {
      toast({
        title: "Nothing to Save",
        description: "Please write a message before saving as draft.",
        variant: "destructive",
      })
      return
    }

    setIsSaving(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSaving(false)

    toast({
      title: "Draft Saved",
      description: "Your message has been saved as a draft and can be found in your drafts folder.",
    })
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="channel">Communication Channel</Label>
          <Select value={formData.channel} onValueChange={(value) => setFormData({ ...formData, channel: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select channel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Email">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email
                </div>
              </SelectItem>
              <SelectItem value="SMS">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  SMS
                </div>
              </SelectItem>
              <SelectItem value="LinkedIn">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  LinkedIn
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="recipients">Recipients</Label>
          <Select
            value={formData.recipients}
            onValueChange={(value) => setFormData({ ...formData, recipients: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select audience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Alumni</SelectItem>
              <SelectItem value="major-donors">Major Donors</SelectItem>
              <SelectItem value="recent-graduates">Recent Graduates</SelectItem>
              <SelectItem value="engaged-supporters">Engaged Supporters</SelectItem>
              <SelectItem value="custom">Custom Segment</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {formData.channel === "Email" && (
        <div className="space-y-2">
          <Label htmlFor="subject">Subject Line</Label>
          <Input
            id="subject"
            placeholder="Enter email subject..."
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="template">Use Template (Optional)</Label>
        <Select value={formData.template} onValueChange={(value) => setFormData({ ...formData, template: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Choose a template" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="welcome">Welcome New Alumni</SelectItem>
            <SelectItem value="thank-you">Donation Thank You</SelectItem>
            <SelectItem value="event-invite">Event Invitation</SelectItem>
            <SelectItem value="custom">Start from scratch</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message Content</Label>
        <Textarea
          id="message"
          placeholder="Write your message here... Use [Name], [Amount], [Date] for personalization"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={6}
        />
        <div className="text-xs text-muted-foreground">
          {formData.channel === "SMS" && `${formData.message.length}/160 characters`}
          Available variables: [Name], [Amount], [Date], [Company], [GraduationYear]
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="scheduled"
          checked={formData.scheduledSend}
          onCheckedChange={(checked) => setFormData({ ...formData, scheduledSend: checked })}
        />
        <Label htmlFor="scheduled">Schedule for later</Label>
      </div>

      {formData.scheduledSend && (
        <div className="space-y-2">
          <Label htmlFor="send-time">Send Time</Label>
          <Input
            id="send-time"
            type="datetime-local"
            value={formData.sendTime}
            onChange={(e) => setFormData({ ...formData, sendTime: e.target.value })}
          />
        </div>
      )}

      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleSaveDraft} disabled={isSaving}>
            {isSaving ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Draft
              </>
            )}
          </Button>
          <Button onClick={handleSendMessage} disabled={isSending}>
            {isSending ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Sending...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                {formData.scheduledSend ? "Schedule Message" : "Send Now"}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
