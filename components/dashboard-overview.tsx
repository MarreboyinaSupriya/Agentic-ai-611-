"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import {
  DollarSign,
  Users,
  TrendingUp,
  Target,
  Mail,
  CalendarIcon,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Star,
  Trophy,
  MessageSquare,
  Zap,
  CheckCircle,
  AlertCircle,
  Send,
  Phone,
} from "lucide-react"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { Switch } from "@/components/ui/switch"
import { Calendar } from "@/components/ui/calendar"

const donationData = [
  { month: "Jan", amount: 45000 },
  { month: "Feb", amount: 52000 },
  { month: "Mar", amount: 48000 },
  { month: "Apr", amount: 61000 },
  { month: "May", amount: 55000 },
  { month: "Jun", amount: 67000 },
]

const engagementData = [
  { name: "High Engagement", value: 35, color: "#8b5cf6" },
  { name: "Medium Engagement", value: 45, color: "#3b82f6" },
  { name: "Low Engagement", value: 20, color: "#6b7280" },
]

const topAlumni = [
  {
    name: "Sarah Johnson",
    class: "1995",
    totalDonated: 125000,
    lastDonation: "2024-01-15",
    engagementScore: 95,
    avatar: "/professional-woman-headshot.png",
  },
  {
    name: "Michael Chen",
    class: "1988",
    totalDonated: 98000,
    lastDonation: "2024-01-10",
    engagementScore: 88,
    avatar: "/professional-man-headshot.png",
  },
  {
    name: "Emily Rodriguez",
    class: "2001",
    totalDonated: 87000,
    lastDonation: "2024-01-20",
    engagementScore: 92,
    avatar: "/professional-woman-headshot.png",
  },
]

const recentCampaigns = [
  {
    name: "Annual Scholarship Fund",
    status: "Active",
    progress: 78,
    raised: 156000,
    goal: 200000,
    responses: 234,
  },
  {
    name: "New Library Wing",
    status: "Planning",
    progress: 12,
    raised: 24000,
    goal: 200000,
    responses: 45,
  },
  {
    name: "Alumni Mentorship Program",
    status: "Active",
    progress: 65,
    raised: 32500,
    goal: 50000,
    responses: 189,
  },
]

export function DashboardOverview() {
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showAIRecommendations, setShowAIRecommendations] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your fundraising efforts.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <CalendarIcon className="mr-2 h-4 w-4" />
            Last 30 days
          </Button>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Target className="mr-2 h-4 w-4" />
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

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Raised</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$328,000</div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +12.5%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alumni</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +8.2%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Campaign Response</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24.8%</div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-red-600">
                <ArrowDownRight className="h-3 w-3 mr-1" />
                -2.1%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Donation</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,247</div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +5.7%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Donation Trends</CardTitle>
            <CardDescription>Monthly donation amounts over the past 6 months</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={donationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Amount"]} />
                <Bar dataKey="amount" fill="hsl(var(--chart-1))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Alumni Engagement</CardTitle>
            <CardDescription>Distribution of engagement levels</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={engagementData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {engagementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Percentage"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {engagementData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Active Campaigns</CardTitle>
            <CardDescription>Current fundraising campaigns and their progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCampaigns.map((campaign, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{campaign.name}</h4>
                      <Badge variant={campaign.status === "Active" ? "default" : "secondary"}>{campaign.status}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>${campaign.raised.toLocaleString()} raised</span>
                      <span>{campaign.responses} responses</span>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="text-sm font-medium">{campaign.progress}%</div>
                    <Progress value={campaign.progress} className="w-20" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Top Alumni</CardTitle>
            <CardDescription>Highest contributing and engaged alumni</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topAlumni.map((alumni, index) => (
                <div key={index} className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={alumni.avatar || "/placeholder.svg"} alt={alumni.name} />
                    <AvatarFallback>
                      {alumni.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">{alumni.name}</h4>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs text-muted-foreground">{alumni.engagementScore}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Class of {alumni.class}</span>
                      <span>${alumni.totalDonated.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and AI-powered recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2 bg-transparent">
              <MessageSquare className="h-5 w-5 text-accent" />
              <div className="text-left">
                <div className="font-medium">Send Campaign</div>
                <div className="text-xs text-muted-foreground">Launch personalized outreach</div>
              </div>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2 bg-transparent">
              <Users className="h-5 w-5 text-accent" />
              <div className="text-left">
                <div className="font-medium">Segment Alumni</div>
                <div className="text-xs text-muted-foreground">AI-powered grouping</div>
              </div>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2 bg-transparent">
              <Trophy className="h-5 w-5 text-accent" />
              <div className="text-left">
                <div className="font-medium">Award Badges</div>
                <div className="text-xs text-muted-foreground">Recognize contributions</div>
              </div>
            </Button>
            <Dialog open={showAIRecommendations} onOpenChange={setShowAIRecommendations}>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2 bg-transparent">
                  <Activity className="h-5 w-5 text-accent" />
                  <div className="text-left">
                    <div className="font-medium">AI Recommendations</div>
                    <div className="text-xs text-muted-foreground">Smart alumni suggestions</div>
                  </div>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-accent" />
                    AI Alumni Recommendations
                  </DialogTitle>
                  <DialogDescription>AI-powered suggestions for your next fundraising outreach</DialogDescription>
                </DialogHeader>
                <AIRecommendations />
              </DialogContent>
            </Dialog>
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
    // Validate required fields
    if (!formData.name || !formData.type || !formData.goal || !formData.targetAudience) {
      alert("Please fill in all required fields before launching the campaign.")
      return
    }

    if (formData.channels.length === 0) {
      alert("Please select at least one communication channel.")
      return
    }

    console.log("[v0] Launching campaign with data:", formData)

    // Show success message with campaign details
    const successMessage =
      `🚀 Campaign "${formData.name}" launched successfully!\n\n` +
      `Target: ${formData.targetAudience}\n` +
      `Goal: $${Number.parseInt(formData.goal).toLocaleString()}\n` +
      `Channels: ${formData.channels.join(", ")}\n\n` +
      `Your campaign is now active and ready to engage alumni!`

    alert(successMessage)
    onClose()
  }

  const handleSaveDraft = () => {
    console.log("[v0] Saving campaign draft:", formData)
    alert(
      `📝 Campaign "${formData.name || "Untitled Campaign"}" saved as draft!\n\nYou can continue editing it later from the Campaigns page.`,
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
                <label htmlFor="name">Campaign Name</label>
                <Input
                  id="name"
                  placeholder="e.g., Annual Scholarship Fund 2024"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="type">Campaign Type</label>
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
              <label htmlFor="description">Description</label>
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
                <label htmlFor="goal">Fundraising Goal ($)</label>
                <Input
                  id="goal"
                  type="number"
                  placeholder="50000"
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="audience">Target Audience</label>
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
                <label>Start Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.startDate ? format(formData.startDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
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
                <label>End Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.endDate ? format(formData.endDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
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
              <label>Communication Channels</label>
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
                    <label htmlFor={channel} className="flex items-center gap-2">
                      {channel === "Email" && <Mail className="h-4 w-4" />}
                      {channel === "SMS" && <MessageSquare className="h-4 w-4" />}
                      {channel === "Phone" && <Phone className="h-4 w-4" />}
                      {channel}
                    </label>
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
                <label htmlFor="email-template">Email Template</label>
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
                <label htmlFor="sms-template">SMS Template</label>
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
                <label htmlFor="linkedin-template">LinkedIn Message Template</label>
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
              <Button variant="outline" onClick={handleSaveDraft}>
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

function AIRecommendations() {
  const recommendedAlumni = [
    {
      name: "Sarah Johnson",
      class: "1995",
      score: 95,
      reason: "High engagement, recent major donor",
      lastDonation: "$5,000 - Dec 2023",
      suggestedAmount: "$7,500",
      avatar: "/professional-woman-headshot.png",
    },
    {
      name: "Michael Chen",
      class: "1988",
      score: 88,
      reason: "Consistent donor, alumni board member",
      lastDonation: "$2,500 - Nov 2023",
      suggestedAmount: "$3,000",
      avatar: "/professional-man-headshot.png",
    },
    {
      name: "Emily Rodriguez",
      class: "2001",
      score: 92,
      reason: "Rising engagement, career milestone",
      lastDonation: "$1,000 - Oct 2023",
      suggestedAmount: "$2,000",
      avatar: "/professional-woman-headshot.png",
    },
    {
      name: "David Park",
      class: "1992",
      score: 85,
      reason: "Lapsed donor, recent re-engagement",
      lastDonation: "$500 - Jan 2022",
      suggestedAmount: "$1,500",
      avatar: "/professional-man-headshot.png",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Campaign Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Optimal Campaign Duration</span>
              <span className="font-medium">45-60 days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Best Send Day</span>
              <span className="font-medium">Tuesday</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Predicted Response Rate</span>
              <span className="font-medium text-green-600">8.5%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Expected Revenue</span>
              <span className="font-medium text-green-600">$52,000</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Channel Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-600" />
                <span className="text-sm">Email</span>
              </div>
              <Badge variant="default">Primary</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-green-600" />
                <span className="text-sm">LinkedIn</span>
              </div>
              <Badge variant="secondary">Follow-up</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-purple-600" />
                <span className="text-sm">Phone</span>
              </div>
              <Badge variant="outline">Major Donors</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Recommended Alumni ({recommendedAlumni.length})
          </CardTitle>
          <CardDescription>AI-selected alumni with highest donation probability</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recommendedAlumni.map((alumni, index) => (
              <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={alumni.avatar || "/placeholder.svg"} alt={alumni.name} />
                  <AvatarFallback>
                    {alumni.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{alumni.name}</h4>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Score: {alumni.score}</Badge>
                      <Badge variant="outline">{alumni.suggestedAmount}</Badge>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Class of {alumni.class} • {alumni.reason}
                  </div>
                  <div className="text-xs text-muted-foreground">Last donation: {alumni.lastDonation}</div>
                </div>
                <Button variant="outline" size="sm">
                  Add to Campaign
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
