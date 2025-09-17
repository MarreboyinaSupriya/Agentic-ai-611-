"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import {
  DollarSign,
  Users,
  Mail,
  Calendar,
  Download,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Heart,
  FileText,
  Table,
} from "lucide-react"

// Mock data for analytics
const donationTrends = [
  { month: "Jan", amount: 45000, donors: 89, avgDonation: 506 },
  { month: "Feb", amount: 52000, donors: 95, avgDonation: 547 },
  { month: "Mar", amount: 48000, donors: 87, avgDonation: 552 },
  { month: "Apr", amount: 61000, donors: 112, avgDonation: 545 },
  { month: "May", amount: 55000, donors: 98, avgDonation: 561 },
  { month: "Jun", amount: 67000, donors: 118, avgDonation: 568 },
  { month: "Jul", amount: 72000, donors: 125, avgDonation: 576 },
  { month: "Aug", amount: 58000, donors: 102, avgDonation: 569 },
  { month: "Sep", amount: 64000, donors: 115, avgDonation: 557 },
  { month: "Oct", amount: 69000, donors: 121, avgDonation: 570 },
  { month: "Nov", amount: 78000, donors: 135, avgDonation: 578 },
  { month: "Dec", amount: 85000, donors: 142, avgDonation: 599 },
]

const campaignPerformance = [
  {
    name: "Annual Scholarship Fund",
    sent: 2500,
    opened: 1875,
    clicked: 563,
    donated: 234,
    raised: 156000,
    responseRate: 9.36,
  },
  { name: "New Library Wing", sent: 1800, opened: 1260, clicked: 315, donated: 89, raised: 67000, responseRate: 4.94 },
  {
    name: "Alumni Mentorship Program",
    sent: 3200,
    opened: 2240,
    clicked: 672,
    donated: 189,
    raised: 32500,
    responseRate: 5.91,
  },
  {
    name: "Emergency Student Aid",
    sent: 1500,
    opened: 1200,
    clicked: 420,
    donated: 156,
    raised: 89000,
    responseRate: 10.4,
  },
  {
    name: "Athletic Facility Upgrade",
    sent: 2200,
    opened: 1540,
    clicked: 462,
    donated: 98,
    raised: 45000,
    responseRate: 4.45,
  },
]

const engagementBySegment = [
  { segment: "Major Donors", engagement: 92, count: 127, avgDonation: 2450 },
  { segment: "Rising Stars", engagement: 78, count: 234, avgDonation: 890 },
  { segment: "Engaged Supporters", engagement: 85, count: 456, avgDonation: 345 },
  { segment: "Potential Donors", engagement: 45, count: 789, avgDonation: 125 },
  { segment: "Inactive", engagement: 12, count: 1241, avgDonation: 0 },
]

const donationByAmount = [
  { range: "$1-$100", count: 1245, percentage: 45.2, color: "#8b5cf6" },
  { range: "$101-$500", count: 789, percentage: 28.6, color: "#3b82f6" },
  { range: "$501-$1000", count: 456, percentage: 16.5, color: "#22c55e" },
  { range: "$1001-$5000", count: 234, percentage: 8.5, color: "#f59e0b" },
  { range: "$5000+", count: 33, percentage: 1.2, color: "#ef4444" },
]

const geographicData = [
  { state: "California", donors: 456, amount: 125000 },
  { state: "New York", amount: 98000, donors: 234 },
  { state: "Texas", amount: 87000, donors: 189 },
  { state: "Florida", amount: 76000, donors: 167 },
  { state: "Illinois", amount: 65000, donors: 145 },
  { state: "Washington", amount: 54000, donors: 123 },
]

const engagementHeatmap = [
  { day: "Mon", hour: "9AM", value: 45 },
  { day: "Mon", hour: "12PM", value: 67 },
  { day: "Mon", hour: "3PM", value: 23 },
  { day: "Mon", hour: "6PM", value: 89 },
  { day: "Tue", hour: "9AM", value: 52 },
  { day: "Tue", hour: "12PM", value: 78 },
  { day: "Tue", hour: "3PM", value: 34 },
  { day: "Tue", hour: "6PM", value: 91 },
  { day: "Wed", hour: "9AM", value: 48 },
  { day: "Wed", hour: "12PM", value: 72 },
  { day: "Wed", hour: "3PM", value: 28 },
  { day: "Wed", hour: "6PM", value: 85 },
]

const aiInsights = [
  {
    title: "Optimal Send Time",
    insight: "Tuesday at 2:00 PM shows 23% higher open rates",
    confidence: 87,
    impact: "High",
  },
  {
    title: "Donor Retention Risk",
    insight: "156 major donors haven't given in 8+ months",
    confidence: 94,
    impact: "Critical",
  },
  {
    title: "Emerging Segment",
    insight: "Young professionals (25-35) showing increased engagement",
    confidence: 76,
    impact: "Medium",
  },
  {
    title: "Campaign Optimization",
    insight: "Scholarship campaigns perform 34% better than facility campaigns",
    confidence: 91,
    impact: "High",
  },
]

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("12months")
  const [selectedMetric, setSelectedMetric] = useState("donations")
  const [exportDialogOpen, setExportDialogOpen] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const exportToPDF = () => {
    const reportData = {
      title: "Fundraising Analytics Report",
      dateRange: timeRange,
      generatedAt: new Date().toLocaleDateString(),
      summary: {
        totalRevenue: "$714,000",
        activeDonors: "1,347",
        campaignResponse: "7.2%",
        retentionRate: "68.4%",
      },
      donationTrends,
      campaignPerformance,
      engagementBySegment,
      donationByAmount,
      geographicData,
      aiInsights,
    }

    const pdfContent = `
      FUNDRAISING ANALYTICS REPORT
      Generated: ${reportData.generatedAt}
      Period: ${timeRange}
      
      EXECUTIVE SUMMARY
      Total Revenue: ${reportData.summary.totalRevenue}
      Active Donors: ${reportData.summary.activeDonors}
      Campaign Response Rate: ${reportData.summary.campaignResponse}
      Donor Retention Rate: ${reportData.summary.retentionRate}
      
      TOP PERFORMING CAMPAIGNS
      ${campaignPerformance
        .map(
          (campaign) =>
            `${campaign.name}: $${campaign.raised.toLocaleString()} raised (${campaign.responseRate}% response rate)`,
        )
        .join("\n")}
      
      AI INSIGHTS
      ${aiInsights
        .map((insight) => `${insight.title}: ${insight.insight} (${insight.confidence}% confidence)`)
        .join("\n")}
    `

    const blob = new Blob([pdfContent], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `fundraising-report-${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    setExportDialogOpen(false)
  }

  const exportToCSV = () => {
    const csvSections = []

    csvSections.push("DONATION TRENDS")
    csvSections.push("Month,Amount,Donors,Average Donation")
    donationTrends.forEach((item) => {
      csvSections.push(`${item.month},${item.amount},${item.donors},${item.avgDonation}`)
    })
    csvSections.push("")

    csvSections.push("CAMPAIGN PERFORMANCE")
    csvSections.push("Campaign Name,Sent,Opened,Clicked,Donated,Raised,Response Rate")
    campaignPerformance.forEach((campaign) => {
      csvSections.push(
        `${campaign.name},${campaign.sent},${campaign.opened},${campaign.clicked},${campaign.donated},${campaign.raised},${campaign.responseRate}`,
      )
    })
    csvSections.push("")

    csvSections.push("GEOGRAPHIC DISTRIBUTION")
    csvSections.push("State,Donors,Amount")
    geographicData.forEach((item) => {
      csvSections.push(`${item.state},${item.donors},${item.amount}`)
    })

    const csvContent = csvSections.join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `fundraising-data-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    setExportDialogOpen(false)
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)

    // Simulate data refresh
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // In a real app, you would fetch fresh data here
    console.log("[v0] Refreshing analytics data...")

    setIsRefreshing(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Analytics & Reports</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into fundraising performance and alumni engagement
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="3months">Last 3 months</SelectItem>
              <SelectItem value="6months">Last 6 months</SelectItem>
              <SelectItem value="12months">Last 12 months</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </Button>
          <Dialog open={exportDialogOpen} onOpenChange={setExportDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Download className="mr-2 h-4 w-4" />
                Export Report
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Export Analytics Report</DialogTitle>
                <DialogDescription>
                  Choose your preferred format to download the complete analytics report.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <Button onClick={exportToPDF} className="flex items-center justify-start gap-3 h-auto p-4">
                  <FileText className="h-5 w-5" />
                  <div className="text-left">
                    <div className="font-medium">Export as PDF Report</div>
                    <div className="text-sm text-muted-foreground">
                      Comprehensive formatted report with insights and summaries
                    </div>
                  </div>
                </Button>
                <Button
                  onClick={exportToCSV}
                  variant="outline"
                  className="flex items-center justify-start gap-3 h-auto p-4 bg-transparent"
                >
                  <Table className="h-5 w-5" />
                  <div className="text-left">
                    <div className="font-medium">Export as CSV Data</div>
                    <div className="text-sm text-muted-foreground">
                      Raw data tables for further analysis in Excel or other tools
                    </div>
                  </div>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$714,000</div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +18.2%
              </span>
              from last year
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Donors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,347</div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +12.5%
              </span>
              from last year
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Campaign Response</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7.2%</div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-red-600">
                <ArrowDownRight className="h-3 w-3 mr-1" />
                -1.8%
              </span>
              from last year
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Retention Rate</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">68.4%</div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +3.1%
              </span>
              from last year
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Donation Trends */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Donation Trends</CardTitle>
                <CardDescription>Monthly donation amounts and donor counts over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={donationTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      formatter={(value, name) => [
                        name === "amount" ? `$${value.toLocaleString()}` : value,
                        name === "amount" ? "Amount" : "Donors",
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="amount"
                      stackId="1"
                      stroke="hsl(var(--chart-1))"
                      fill="hsl(var(--chart-1))"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Donation Distribution</CardTitle>
                <CardDescription>Breakdown by donation amount ranges</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={donationByAmount}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="count"
                    >
                      {donationByAmount.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value, name) => [`${value} donors`, "Count"]} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {donationByAmount.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span>{item.range}</span>
                      </div>
                      <span className="font-medium">{item.percentage}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Geographic Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Geographic Distribution</CardTitle>
              <CardDescription>Donations by state/region</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={geographicData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="state" type="category" width={80} />
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Amount"]} />
                  <Bar dataKey="amount" fill="hsl(var(--chart-2))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Performance</CardTitle>
              <CardDescription>Detailed metrics for all active and recent campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaignPerformance.map((campaign, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{campaign.name}</h4>
                      <Badge variant={campaign.responseRate > 7 ? "default" : "secondary"}>
                        {campaign.responseRate}% response rate
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Sent</div>
                        <div className="font-medium">{campaign.sent.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Opened</div>
                        <div className="font-medium">{campaign.opened.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">
                          {((campaign.opened / campaign.sent) * 100).toFixed(1)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Clicked</div>
                        <div className="font-medium">{campaign.clicked.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">
                          {((campaign.clicked / campaign.opened) * 100).toFixed(1)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Donated</div>
                        <div className="font-medium">{campaign.donated.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">
                          ${Math.round(campaign.raised / campaign.donated)} avg
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Raised</div>
                        <div className="font-medium">${campaign.raised.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">
                          ${Math.round(campaign.raised / campaign.donated)} avg
                        </div>
                      </div>
                    </div>
                    <Progress value={(campaign.donated / campaign.sent) * 100 * 10} className="w-full" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Engagement by Segment</CardTitle>
                <CardDescription>Average engagement scores across alumni segments</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={engagementBySegment}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="segment" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name="Engagement"
                      dataKey="engagement"
                      stroke="hsl(var(--chart-1))"
                      fill="hsl(var(--chart-1))"
                      fillOpacity={0.3}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Engagement vs Donation</CardTitle>
                <CardDescription>Correlation between engagement scores and donation amounts</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={engagementBySegment}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="engagement" name="Engagement Score" />
                    <YAxis dataKey="avgDonation" name="Avg Donation" />
                    <Tooltip
                      formatter={(value, name) => [
                        name === "avgDonation" ? `$${value}` : value,
                        name === "avgDonation" ? "Avg Donation" : "Engagement Score",
                      ]}
                    />
                    <Scatter dataKey="avgDonation" fill="hsl(var(--chart-3))" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Engagement Activity Heatmap</CardTitle>
              <CardDescription>Peak engagement times throughout the week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground mb-4">
                Higher values indicate more alumni activity (email opens, website visits, event registrations)
              </div>
              <div className="grid grid-cols-4 gap-2">
                {engagementHeatmap.map((item, index) => (
                  <div
                    key={index}
                    className="p-3 rounded text-center text-sm"
                    style={{
                      backgroundColor: `hsl(var(--chart-1) / ${item.value / 100})`,
                      color: item.value > 50 ? "white" : "hsl(var(--foreground))",
                    }}
                  >
                    <div className="font-medium">{item.day}</div>
                    <div className="text-xs">{item.hour}</div>
                    <div className="font-bold">{item.value}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Alumni by Graduation Decade</CardTitle>
                <CardDescription>Distribution of alumni across graduation years</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={[
                      { decade: "1970s", count: 234, donations: 45000 },
                      { decade: "1980s", count: 456, donations: 89000 },
                      { decade: "1990s", count: 678, donations: 156000 },
                      { decade: "2000s", count: 789, donations: 234000 },
                      { decade: "2010s", count: 567, donations: 123000 },
                      { decade: "2020s", count: 123, donations: 12000 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="decade" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="hsl(var(--chart-4))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Professional Industries</CardTitle>
                <CardDescription>Top industries where alumni work</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { industry: "Technology", count: 567, percentage: 23.4 },
                    { industry: "Finance", count: 456, percentage: 18.8 },
                    { industry: "Healthcare", count: 345, percentage: 14.2 },
                    { industry: "Education", count: 234, percentage: 9.7 },
                    { industry: "Legal", count: 189, percentage: 7.8 },
                    { industry: "Other", count: 634, percentage: 26.1 },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-chart-1" />
                        <span className="text-sm font-medium">{item.industry}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={item.percentage} className="w-20" />
                        <span className="text-sm text-muted-foreground w-12">{item.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="ai-insights" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Insights</CardTitle>
              <CardDescription>Machine learning analysis and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {aiInsights.map((insight, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{insight.title}</h4>
                      <Badge
                        variant={
                          insight.impact === "Critical"
                            ? "destructive"
                            : insight.impact === "High"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {insight.impact}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{insight.insight}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Confidence:</span>
                        <Progress value={insight.confidence} className="w-20" />
                        <span className="text-xs font-medium">{insight.confidence}%</span>
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-3 w-3" />
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Predictive Analytics</CardTitle>
              <CardDescription>AI predictions for the next quarter</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 border rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">$89,000</div>
                  <div className="text-sm text-muted-foreground">Predicted Revenue</div>
                  <div className="text-xs text-muted-foreground mt-1">Next 3 months</div>
                </div>
                <div className="p-4 border rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">156</div>
                  <div className="text-sm text-muted-foreground">New Donors</div>
                  <div className="text-xs text-muted-foreground mt-1">Likely to give</div>
                </div>
                <div className="p-4 border rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-600">23</div>
                  <div className="text-sm text-muted-foreground">At-Risk Donors</div>
                  <div className="text-xs text-muted-foreground mt-1">Need attention</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
