"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import {
  Target,
  Plus,
  Search,
  Filter,
  Play,
  Pause,
  Edit,
  Copy,
  CalendarIcon,
  Mail,
  MessageSquare,
  Phone,
  Users,
  DollarSign,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Brain,
  Zap,
  Send,
} from "lucide-react"
import { format } from "date-fns"

// Mock campaign data
const campaigns = [
  {
    id: 1,
    name: "Annual Scholarship Fund 2024",
    description: "Supporting deserving students with financial aid for the upcoming academic year",
    status: "Active",
    type: "Scholarship",
    goal: 200000,
    raised: 156000,
    startDate: "2024-01-15",
    endDate: "2024-03-15",
    targetAudience: "All Alumni",
    channels: ["Email", "LinkedIn", "SMS"],
    recipients: 2500,
    opened: 1875,
    clicked: 563,
    donated: 234,
    responseRate: 9.36,
    avgDonation: 667,
    createdBy: "Sarah Johnson",
    lastModified: "2024-01-20",
  },
  {
    id: 2,
    name: "New Library Wing Construction",
    description: "Building a state-of-the-art library wing to enhance student learning experience",
    status: "Planning",
    type: "Infrastructure",
    goal: 500000,
    raised: 67000,
    startDate: "2024-02-01",
    endDate: "2024-06-01",
    targetAudience: "Major Donors",
    channels: ["Email", "Phone"],
    recipients: 1800,
    opened: 1260,
    clicked: 315,
    donated: 89,
    responseRate: 4.94,
    avgDonation: 753,
    createdBy: "Michael Chen",
    lastModified: "2024-01-18",
  },
  {
    id: 3,
    name: "Alumni Mentorship Program",
    description: "Connecting current students with successful alumni for career guidance",
    status: "Active",
    type: "Program",
    goal: 50000,
    raised: 32500,
    startDate: "2024-01-10",
    endDate: "2024-04-10",
    targetAudience: "Recent Graduates",
    channels: ["Email", "LinkedIn"],
    recipients: 3200,
    opened: 2240,
    clicked: 672,
    donated: 189,
    responseRate: 5.91,
    avgDonation: 172,
    createdBy: "Emily Rodriguez",
    lastModified: "2024-01-22",
  },
  {
    id: 4,
    name: "Emergency Student Aid Fund",
    description: "Providing immediate financial assistance to students facing unexpected hardships",
    status: "Completed",
    type: "Emergency",
    goal: 75000,
    raised: 89000,
    startDate: "2023-11-01",
    endDate: "2023-12-31",
    targetAudience: "Engaged Supporters",
    channels: ["Email", "SMS", "LinkedIn"],
    recipients: 1500,
    opened: 1200,
    clicked: 420,
    donated: 156,
    responseRate: 10.4,
    avgDonation: 571,
    createdBy: "David Park",
    lastModified: "2024-01-05",
  },
]

const campaignTemplates = [
  {
    id: 1,
    name: "Annual Giving Campaign",
    description: "Standard template for yearly fundraising drives",
    type: "Annual",
    estimatedGoal: 150000,
    duration: "3 months",
    channels: ["Email", "LinkedIn", "SMS"],
  },
  {
    id: 2,
    name: "Capital Campaign",
    description: "Template for major infrastructure projects",
    type: "Infrastructure",
    estimatedGoal: 500000,
    duration: "6 months",
    channels: ["Email", "Phone", "LinkedIn"],
  },
  {
    id: 3,
    name: "Emergency Response",
    description: "Quick deployment template for urgent needs",
    type: "Emergency",
    estimatedGoal: 50000,
    duration: "1 month",
    channels: ["Email", "SMS"],
  },
]

const statusColors = {
  Active: "bg-green-100 text-green-800",
  Planning: "bg-blue-100 text-blue-800",
  Paused: "bg-yellow-100 text-yellow-800",
  Completed: "bg-gray-100 text-gray-800",
  Draft: "bg-purple-100 text-purple-800",
}

export function CampaignManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedCampaign, setSelectedCampaign] = useState(null)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showAISuggestions, setShowAISuggestions] = useState(false)

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch =
      campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || campaign.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleLaunchCampaign = (campaignId) => {
    console.log("[v0] Launching campaign:", campaignId)
    alert("Campaign launched successfully! 🚀")
  }

  const handlePauseCampaign = (campaignId) => {
    console.log("[v0] Pausing campaign:", campaignId)
    alert("Campaign paused successfully! ⏸️")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Campaign Management</h1>
          <p className="text-muted-foreground">Create, manage, and track your fundraising campaigns</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={showAISuggestions} onOpenChange={setShowAISuggestions}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Brain className="mr-2 h-4 w-4" />
                AI Suggestions
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-accent" />
                  AI Campaign Suggestions
                </DialogTitle>
                <DialogDescription>Smart recommendations for optimizing your campaigns</DialogDescription>
              </DialogHeader>
              <AICampaignSuggestions />
            </DialogContent>
          </Dialog>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Campaign
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Campaign</DialogTitle>
                <DialogDescription>Set up a new fundraising campaign with AI-powered recommendations</DialogDescription>
              </DialogHeader>
              <CreateCampaignForm onClose={() => setShowCreateDialog(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaigns.filter((c) => c.status === "Active").length}</div>
            <p className="text-xs text-muted-foreground">2 launching this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Raised</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${campaigns.reduce((sum, c) => sum + c.raised, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Across all campaigns</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(campaigns.reduce((sum, c) => sum + c.responseRate, 0) / campaigns.length).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">+1.2% from last quarter</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Recipients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {campaigns.reduce((sum, c) => sum + c.recipients, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Unique alumni reached</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Directory</CardTitle>
          <CardDescription>Manage all your fundraising campaigns in one place</CardDescription>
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
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-48">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Planning">Planning</SelectItem>
                  <SelectItem value="Paused">Paused</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="text-sm text-muted-foreground">
              Showing {filteredCampaigns.length} of {campaigns.length} campaigns
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Campaign List */}
      <div className="grid gap-4">
        {filteredCampaigns.map((campaign) => (
          <Card key={campaign.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{campaign.name}</h3>
                        <Badge className={statusColors[campaign.status]}>{campaign.status}</Badge>
                        <Badge variant="outline">{campaign.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{campaign.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Progress</div>
                      <div className="flex items-center gap-2">
                        <Progress value={(campaign.raised / campaign.goal) * 100} className="flex-1" />
                        <span className="text-sm font-medium">
                          {Math.round((campaign.raised / campaign.goal) * 100)}%
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        ${campaign.raised.toLocaleString()} of ${campaign.goal.toLocaleString()}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground">Response Rate</div>
                      <div className="text-lg font-semibold">{campaign.responseRate}%</div>
                      <div className="text-xs text-muted-foreground">
                        {campaign.donated} of {campaign.recipients} donated
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground">Avg Donation</div>
                      <div className="text-lg font-semibold">${campaign.avgDonation}</div>
                      <div className="text-xs text-muted-foreground">Per donor</div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground">Duration</div>
                      <div className="text-lg font-semibold">
                        {Math.ceil(
                          (new Date(campaign.endDate).getTime() - new Date(campaign.startDate).getTime()) /
                            (1000 * 60 * 60 * 24),
                        )}{" "}
                        days
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {format(new Date(campaign.startDate), "MMM d")} - {format(new Date(campaign.endDate), "MMM d")}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-sm">
                      <Users className="h-3 w-3 text-blue-600" />
                      <span>{campaign.targetAudience}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {campaign.channels.map((channel, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {channel === "Email" && <Mail className="h-3 w-3 mr-1" />}
                          {channel === "SMS" && <MessageSquare className="h-3 w-3 mr-1" />}
                          {channel === "Phone" && <Phone className="h-3 w-3 mr-1" />}
                          {channel}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  {campaign.status === "Active" && (
                    <Button variant="outline" size="sm" onClick={() => handlePauseCampaign(campaign.id)}>
                      <Pause className="mr-2 h-4 w-4" />
                      Pause
                    </Button>
                  )}
                  {campaign.status === "Planning" && (
                    <Button variant="outline" size="sm" onClick={() => handleLaunchCampaign(campaign.id)}>
                      <Play className="mr-2 h-4 w-4" />
                      Launch
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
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

      {/* Campaign Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Templates</CardTitle>
          <CardDescription>Quick start templates for common campaign types</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {campaignTemplates.map((template) => (
              <div key={template.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">{template.name}</h4>
                  <Badge variant="outline">{template.type}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{template.description}</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Goal:</span>
                    <div className="font-medium">${template.estimatedGoal.toLocaleString()}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Duration:</span>
                    <div className="font-medium">{template.duration}</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {template.channels.map((channel, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {channel}
                    </Badge>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Use Template
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function AICampaignSuggestions() {
  const suggestions = [
    {
      type: "Timing",
      title: "Optimal Launch Window",
      description: "Launch your next campaign between March 15-30 for 18% higher response rates",
      impact: "High",
      icon: <Calendar className="h-5 w-5 text-blue-600" />,
    },
    {
      type: "Audience",
      title: "Segment Opportunity",
      description: "Create a separate campaign for Class of 2010-2015 with 25% higher donation potential",
      impact: "High",
      icon: <Users className="h-5 w-5 text-green-600" />,
    },
    {
      type: "Content",
      title: "Message Optimization",
      description: "Add personal success stories to increase emotional connection by 15%",
      impact: "Medium",
      icon: <MessageSquare className="h-5 w-5 text-purple-600" />,
    },
    {
      type: "Channel",
      title: "Multi-Channel Strategy",
      description: "Add LinkedIn outreach for alumni in tech industry for 30% better engagement",
      impact: "High",
      icon: <Mail className="h-5 w-5 text-orange-600" />,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-4">
        {suggestions.map((suggestion, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-muted rounded-lg">{suggestion.icon}</div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{suggestion.title}</h4>
                    <Badge variant={suggestion.impact === "High" ? "default" : "secondary"}>
                      {suggestion.impact} Impact
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{suggestion.type}</Badge>
                    <Button variant="outline" size="sm">
                      Apply Suggestion
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Predictions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-green-600">+23%</div>
              <div className="text-sm text-muted-foreground">Expected Response Rate Increase</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-blue-600">$67K</div>
              <div className="text-sm text-muted-foreground">Projected Additional Revenue</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-purple-600">340</div>
              <div className="text-sm text-muted-foreground">New Donors Estimated</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function CreateCampaignForm({ onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "",
    goal: "",
    startDate: null,
    endDate: null,
    targetAudience: "",
    channels: [],
    emailTemplate: "",
    smsTemplate: "",
    linkedinTemplate: "",
  })

  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  const handleLaunchCampaign = () => {
    console.log("[v0] Launching campaign with data:", formData)

    // Validate required fields
    if (!formData.name || !formData.type || !formData.goal) {
      alert("Please fill in all required fields before launching.")
      return
    }

    // Here you would typically send the data to your backend
    alert(
      `Campaign "${formData.name}" launched successfully! 🚀\n\nTarget: $${formData.goal}\nAudience: ${formData.targetAudience}\nChannels: ${formData.channels.join(", ")}`,
    )
    onClose()
  }

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div key={i} className={`h-2 w-8 rounded-full ${i + 1 <= currentStep ? "bg-accent" : "bg-muted"}`} />
          ))}
        </div>
        <div className="text-sm text-muted-foreground">
          Step {currentStep} of {totalSteps}
        </div>
      </div>

      <Tabs value={`step-${currentStep}`} className="w-full">
        <TabsContent value="step-1" className="space-y-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Campaign Basics</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Campaign Name</Label>
                <Input
                  id="name"
                  placeholder="e.g., Annual Scholarship Fund 2024"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Campaign Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select campaign type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Scholarship">Scholarship</SelectItem>
                    <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                    <SelectItem value="Program">Program</SelectItem>
                    <SelectItem value="Emergency">Emergency</SelectItem>
                    <SelectItem value="Annual">Annual Giving</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the purpose and impact of this campaign..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="goal">Fundraising Goal ($)</Label>
                <Input
                  id="goal"
                  type="number"
                  placeholder="50000"
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="audience">Target Audience</Label>
                <Select
                  value={formData.targetAudience}
                  onValueChange={(value) => setFormData({ ...formData, targetAudience: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select target audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Alumni">All Alumni</SelectItem>
                    <SelectItem value="Major Donors">Major Donors</SelectItem>
                    <SelectItem value="Recent Graduates">Recent Graduates</SelectItem>
                    <SelectItem value="Engaged Supporters">Engaged Supporters</SelectItem>
                    <SelectItem value="Lapsed Donors">Lapsed Donors</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="step-2" className="space-y-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Timeline & Schedule</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.startDate ? format(formData.startDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.startDate}
                      onSelect={(date) => setFormData({ ...formData, startDate: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.endDate ? format(formData.endDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.endDate}
                      onSelect={(date) => setFormData({ ...formData, endDate: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Communication Channels</Label>
              <div className="space-y-2">
                {["Email", "SMS", "LinkedIn", "Phone"].map((channel) => (
                  <div key={channel} className="flex items-center space-x-2">
                    <Switch
                      id={channel}
                      checked={formData.channels.includes(channel)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setFormData({
                            ...formData,
                            channels: [...formData.channels, channel],
                          })
                        } else {
                          setFormData({
                            ...formData,
                            channels: formData.channels.filter((c) => c !== channel),
                          })
                        }
                      }}
                    />
                    <Label htmlFor={channel} className="flex items-center gap-2">
                      {channel === "Email" && <Mail className="h-4 w-4" />}
                      {channel === "SMS" && <MessageSquare className="h-4 w-4" />}
                      {channel === "Phone" && <Phone className="h-4 w-4" />}
                      {channel}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="step-3" className="space-y-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Message Templates</h3>
            {formData.channels.includes("Email") && (
              <div className="space-y-2">
                <Label htmlFor="email-template">Email Template</Label>
                <Textarea
                  id="email-template"
                  placeholder="Dear [Name], We're excited to share..."
                  value={formData.emailTemplate}
                  onChange={(e) => setFormData({ ...formData, emailTemplate: e.target.value })}
                  rows={4}
                />
              </div>
            )}
            {formData.channels.includes("SMS") && (
              <div className="space-y-2">
                <Label htmlFor="sms-template">SMS Template</Label>
                <Textarea
                  id="sms-template"
                  placeholder="Hi [Name], support our scholarship fund..."
                  value={formData.smsTemplate}
                  onChange={(e) => setFormData({ ...formData, smsTemplate: e.target.value })}
                  rows={2}
                />
                <div className="text-xs text-muted-foreground">Keep it under 160 characters</div>
              </div>
            )}
            {formData.channels.includes("LinkedIn") && (
              <div className="space-y-2">
                <Label htmlFor="linkedin-template">LinkedIn Message Template</Label>
                <Textarea
                  id="linkedin-template"
                  placeholder="Hello [Name], I hope you're doing well..."
                  value={formData.linkedinTemplate}
                  onChange={(e) => setFormData({ ...formData, linkedinTemplate: e.target.value })}
                  rows={3}
                />
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="step-4" className="space-y-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">AI Recommendations</h3>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-accent" />
                  Optimization Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="font-medium">Optimal Send Time</div>
                    <div className="text-sm text-muted-foreground">
                      Tuesday at 2:00 PM shows 23% higher open rates for your target audience
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <div className="font-medium">Subject Line Optimization</div>
                    <div className="text-sm text-muted-foreground">
                      Consider adding urgency or personal connection for better engagement
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                  <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="font-medium">Expected Performance</div>
                    <div className="text-sm text-muted-foreground">
                      Based on similar campaigns: 8.2% response rate, $45,000 projected revenue
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
        >
          Previous
        </Button>
        <div className="flex items-center gap-2">
          {currentStep < totalSteps ? (
            <Button onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}>Next</Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" onClick={onClose}>
                Save Draft
              </Button>
              <Button onClick={handleLaunchCampaign}>
                <Send className="mr-2 h-4 w-4" />
                Launch Campaign
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
