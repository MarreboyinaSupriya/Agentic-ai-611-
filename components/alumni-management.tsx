"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { toast } from "@/hooks/use-toast"
import {
  Users,
  Search,
  Filter,
  Plus,
  Star,
  Calendar,
  MapPin,
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  DollarSign,
  Activity,
  Target,
  Brain,
  Zap,
  ExternalLink,
  Download,
} from "lucide-react"

// Mock data for alumni
const alumniData = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    graduationYear: 1995,
    degree: "MBA",
    major: "Business Administration",
    location: "New York, NY",
    company: "Goldman Sachs",
    position: "Managing Director",
    totalDonated: 125000,
    lastDonation: "2024-01-15",
    donationCount: 12,
    engagementScore: 95,
    givingLikelihood: 92,
    preferredContact: "Email",
    interests: ["Finance", "Mentorship", "Scholarships"],
    events: 8,
    avatar: "/professional-woman-headshot.png",
    segment: "Major Donor",
    status: "Active",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "m.chen@techcorp.com",
    phone: "+1 (555) 987-6543",
    graduationYear: 1988,
    degree: "MS",
    major: "Computer Science",
    location: "San Francisco, CA",
    company: "TechCorp",
    position: "CTO",
    totalDonated: 98000,
    lastDonation: "2024-01-10",
    donationCount: 15,
    engagementScore: 88,
    givingLikelihood: 85,
    preferredContact: "LinkedIn",
    interests: ["Technology", "Innovation", "Student Programs"],
    events: 12,
    avatar: "/professional-man-headshot.png",
    segment: "Major Donor",
    status: "Active",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.r@lawfirm.com",
    phone: "+1 (555) 456-7890",
    graduationYear: 2001,
    degree: "JD",
    major: "Law",
    location: "Chicago, IL",
    company: "Rodriguez & Associates",
    position: "Partner",
    totalDonated: 87000,
    lastDonation: "2024-01-20",
    donationCount: 9,
    engagementScore: 92,
    givingLikelihood: 89,
    preferredContact: "Phone",
    interests: ["Legal Aid", "Diversity", "Alumni Events"],
    events: 6,
    avatar: "/professional-woman-headshot.png",
    segment: "Major Donor",
    status: "Active",
  },
  {
    id: 4,
    name: "David Park",
    email: "david.park@startup.io",
    phone: "+1 (555) 321-0987",
    graduationYear: 2010,
    degree: "BS",
    major: "Engineering",
    location: "Austin, TX",
    company: "InnovateTech",
    position: "Founder & CEO",
    totalDonated: 15000,
    lastDonation: "2023-12-05",
    donationCount: 3,
    engagementScore: 76,
    givingLikelihood: 78,
    preferredContact: "Email",
    interests: ["Entrepreneurship", "STEM Education", "Innovation"],
    events: 4,
    avatar: "/professional-man-headshot.png",
    segment: "Rising Star",
    status: "Active",
  },
  {
    id: 5,
    name: "Lisa Thompson",
    email: "lisa.thompson@nonprofit.org",
    phone: "+1 (555) 654-3210",
    graduationYear: 2005,
    degree: "MA",
    major: "Social Work",
    location: "Seattle, WA",
    company: "Community Foundation",
    position: "Program Director",
    totalDonated: 5500,
    lastDonation: "2024-01-08",
    donationCount: 8,
    engagementScore: 82,
    givingLikelihood: 65,
    preferredContact: "Email",
    interests: ["Social Justice", "Community Development", "Volunteering"],
    events: 15,
    avatar: "/professional-woman-headshot.png",
    segment: "Engaged Supporter",
    status: "Active",
  },
]

const segmentColors = {
  "Major Donor": "bg-green-100 text-green-800",
  "Rising Star": "bg-blue-100 text-blue-800",
  "Engaged Supporter": "bg-purple-100 text-purple-800",
  "Potential Donor": "bg-yellow-100 text-yellow-800",
  Inactive: "bg-gray-100 text-gray-800",
}

export function AlumniManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSegment, setSelectedSegment] = useState("all")
  const [selectedAlumni, setSelectedAlumni] = useState(null)
  const [isAddAlumniOpen, setIsAddAlumniOpen] = useState(false)
  const [isAIRecommendationsOpen, setIsAIRecommendationsOpen] = useState(false)
  const [newAlumni, setNewAlumni] = useState({
    name: "",
    email: "",
    phone: "",
    graduationYear: "",
    degree: "",
    major: "",
    location: "",
    company: "",
    position: "",
    preferredContact: "Email",
    interests: "",
  })

  const filteredAlumni = alumniData.filter((alumni) => {
    const matchesSearch =
      alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alumni.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alumni.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSegment = selectedSegment === "all" || alumni.segment === selectedSegment
    return matchesSearch && matchesSegment
  })

  const handleAddAlumni = () => {
    if (!newAlumni.name || !newAlumni.email || !newAlumni.graduationYear) {
      toast({
        title: "Missing Information",
        description: "Please fill in at least name, email, and graduation year.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Alumni Added Successfully",
      description: `${newAlumni.name} has been added to the alumni database.`,
    })

    setNewAlumni({
      name: "",
      email: "",
      phone: "",
      graduationYear: "",
      degree: "",
      major: "",
      location: "",
      company: "",
      position: "",
      preferredContact: "Email",
      interests: "",
    })
    setIsAddAlumniOpen(false)
  }

  const handleContact = (alumni, method) => {
    if (method === "email") {
      window.open(`mailto:${alumni.email}?subject=Alumni Outreach&body=Dear ${alumni.name},%0D%0A%0D%0A`)
    } else if (method === "phone") {
      window.open(`tel:${alumni.phone}`)
    }

    toast({
      title: "Contact Initiated",
      description: `Opening ${method} to contact ${alumni.name}`,
    })
  }

  const handleAIRecommendations = () => {
    setIsAIRecommendationsOpen(true)
    toast({
      title: "AI Analysis Complete",
      description: "Generated personalized recommendations for your alumni outreach strategy.",
    })
  }

  const handleExportRecommendations = () => {
    const recommendations = {
      highPotentialAlumni: [
        {
          name: "Robert Chen",
          score: 94,
          potential: "$50,000+",
          reason: "Recent promotion to VP, strong engagement history",
          action: "Personal meeting recommended",
        },
        {
          name: "Maria Rodriguez",
          score: 91,
          potential: "$25,000+",
          reason: "High net worth, attended recent events",
          action: "Scholarship fund appeal",
        },
        {
          name: "James Wilson",
          score: 88,
          potential: "$15,000+",
          reason: "Consistent small donor, career milestone",
          action: "Upgrade solicitation",
        },
      ],
      reEngagementTargets: [
        {
          name: "Jennifer Park",
          lastContact: "8 months ago",
          trigger: "New job at Fortune 500 company",
          approach: "Congratulatory message + networking event invite",
        },
        {
          name: "Michael Thompson",
          lastContact: "1 year ago",
          trigger: "Company IPO announcement",
          approach: "Personal note + major gift conversation",
        },
        {
          name: "Sarah Kim",
          lastContact: "6 months ago",
          trigger: "Industry award recognition",
          approach: "Feature in alumni newsletter + speaking opportunity",
        },
      ],
      strategies: {
        optimalTiming: {
          bestDay: "Tuesday",
          optimalTime: "10-11 AM",
          responseRateIncrease: "+23%",
        },
        messageOptimization: {
          subjectLineLength: "6-8 words",
          personalization: "High impact",
          callToAction: "Single, clear",
        },
        segmentationInsights: [
          { segment: "Major Donors", count: 127, focus: "Focus on stewardship and upgrade opportunities" },
          { segment: "Rising Stars", count: 234, focus: "Engage with career milestone recognition" },
          { segment: "Engaged Supporters", count: 456, focus: "Invite to events and volunteer opportunities" },
        ],
        campaignRecommendations: [
          { name: "Scholarship Fund", appeal: "High appeal to education-focused alumni", estimate: "$125K" },
          { name: "Innovation Lab", appeal: "Appeals to tech industry alumni", estimate: "$200K" },
        ],
      },
    }

    // Create CSV content
    const csvContent = [
      "AI Recommendations Export - " + new Date().toLocaleDateString(),
      "",
      "HIGH-POTENTIAL ALUMNI",
      "Name,Score,Potential,Reason,Recommended Action",
      ...recommendations.highPotentialAlumni.map(
        (alumni) => `"${alumni.name}",${alumni.score},"${alumni.potential}","${alumni.reason}","${alumni.action}"`,
      ),
      "",
      "RE-ENGAGEMENT TARGETS",
      "Name,Last Contact,Trigger,Approach",
      ...recommendations.reEngagementTargets.map(
        (alumni) => `"${alumni.name}","${alumni.lastContact}","${alumni.trigger}","${alumni.approach}"`,
      ),
      "",
      "STRATEGY INSIGHTS",
      "Optimal Timing",
      `Best Day,${recommendations.strategies.optimalTiming.bestDay}`,
      `Optimal Time,${recommendations.strategies.optimalTiming.optimalTime}`,
      `Response Rate Increase,${recommendations.strategies.optimalTiming.responseRateIncrease}`,
      "",
      "Segmentation Insights",
      "Segment,Count,Focus",
      ...recommendations.strategies.segmentationInsights.map(
        (segment) => `"${segment.segment}",${segment.count},"${segment.focus}"`,
      ),
      "",
      "Campaign Recommendations",
      "Campaign,Appeal,Estimate",
      ...recommendations.strategies.campaignRecommendations.map(
        (campaign) => `"${campaign.name}","${campaign.appeal}","${campaign.estimate}"`,
      ),
    ].join("\n")

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `ai-recommendations-${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: "Export Complete",
      description: "AI recommendations have been exported to CSV file.",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Alumni Management</h1>
          <p className="text-muted-foreground">Manage alumni profiles, segmentation, and engagement scoring</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isAIRecommendationsOpen} onOpenChange={setIsAIRecommendationsOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" onClick={handleAIRecommendations}>
                <Brain className="mr-2 h-4 w-4" />
                AI Recommendations
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>AI-Powered Alumni Recommendations</DialogTitle>
                <DialogDescription>
                  Smart insights and recommendations for optimizing your alumni engagement strategy
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="high-potential" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="high-potential">High-Potential Alumni</TabsTrigger>
                  <TabsTrigger value="re-engagement">Re-engagement Targets</TabsTrigger>
                  <TabsTrigger value="strategies">Outreach Strategies</TabsTrigger>
                </TabsList>

                <TabsContent value="high-potential" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5 text-green-600" />
                        Top Prospects for Major Gifts
                      </CardTitle>
                      <CardDescription>Alumni with highest likelihood of making significant donations</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          {
                            name: "Robert Chen",
                            score: 94,
                            potential: "$50,000+",
                            reason: "Recent promotion to VP, strong engagement history",
                            action: "Personal meeting recommended",
                          },
                          {
                            name: "Maria Rodriguez",
                            score: 91,
                            potential: "$25,000+",
                            reason: "High net worth, attended recent events",
                            action: "Scholarship fund appeal",
                          },
                          {
                            name: "James Wilson",
                            score: 88,
                            potential: "$15,000+",
                            reason: "Consistent small donor, career milestone",
                            action: "Upgrade solicitation",
                          },
                        ].map((prospect, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <h4 className="font-medium">{prospect.name}</h4>
                                <Badge variant="secondary">Score: {prospect.score}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{prospect.reason}</p>
                              <p className="text-sm font-medium text-green-600">{prospect.action}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-green-600">{prospect.potential}</div>
                              <Button size="sm" variant="outline">
                                View Profile
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="re-engagement" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="h-5 w-5 text-orange-600" />
                        Alumni Ready for Re-engagement
                      </CardTitle>
                      <CardDescription>Previously active alumni who may be ready to reconnect</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          {
                            name: "Jennifer Park",
                            lastContact: "8 months ago",
                            trigger: "New job at Fortune 500 company",
                            approach: "Congratulatory message + networking event invite",
                          },
                          {
                            name: "Michael Thompson",
                            lastContact: "1 year ago",
                            trigger: "Company IPO announcement",
                            approach: "Personal note + major gift conversation",
                          },
                          {
                            name: "Sarah Kim",
                            lastContact: "6 months ago",
                            trigger: "Industry award recognition",
                            approach: "Feature in alumni newsletter + speaking opportunity",
                          },
                        ].map((alumni, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="space-y-1">
                              <h4 className="font-medium">{alumni.name}</h4>
                              <p className="text-sm text-muted-foreground">Last contact: {alumni.lastContact}</p>
                              <p className="text-sm font-medium text-orange-600">Trigger: {alumni.trigger}</p>
                              <p className="text-sm text-blue-600">{alumni.approach}</p>
                            </div>
                            <Button size="sm">Start Outreach</Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="strategies" className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Zap className="h-5 w-5 text-purple-600" />
                          Optimal Timing
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Best outreach day:</span>
                            <Badge>Tuesday</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Optimal time:</span>
                            <Badge>10-11 AM</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Response rate:</span>
                            <Badge variant="secondary">+23%</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Mail className="h-5 w-5 text-blue-600" />
                          Message Optimization
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Subject line length:</span>
                            <Badge>6-8 words</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Personalization:</span>
                            <Badge>High impact</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Call-to-action:</span>
                            <Badge variant="secondary">Single, clear</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Users className="h-5 w-5 text-green-600" />
                          Segmentation Insights
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="p-3 bg-green-50 rounded-lg">
                            <p className="text-sm font-medium">Major Donors (127)</p>
                            <p className="text-xs text-muted-foreground">
                              Focus on stewardship and upgrade opportunities
                            </p>
                          </div>
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm font-medium">Rising Stars (234)</p>
                            <p className="text-xs text-muted-foreground">Engage with career milestone recognition</p>
                          </div>
                          <div className="p-3 bg-purple-50 rounded-lg">
                            <p className="text-sm font-medium">Engaged Supporters (456)</p>
                            <p className="text-xs text-muted-foreground">
                              Invite to events and volunteer opportunities
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <DollarSign className="h-5 w-5 text-yellow-600" />
                          Campaign Recommendations
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="p-3 border rounded-lg">
                            <p className="text-sm font-medium">Scholarship Fund</p>
                            <p className="text-xs text-muted-foreground">High appeal to education-focused alumni</p>
                            <Badge variant="secondary" className="mt-1">
                              Est. $125K
                            </Badge>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <p className="text-sm font-medium">Innovation Lab</p>
                            <p className="text-xs text-muted-foreground">Appeals to tech industry alumni</p>
                            <Badge variant="secondary" className="mt-1">
                              Est. $200K
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsAIRecommendationsOpen(false)}>
                  Close
                </Button>
                <Button onClick={handleExportRecommendations}>
                  <Download className="mr-2 h-4 w-4" />
                  Export Recommendations
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isAddAlumniOpen} onOpenChange={setIsAddAlumniOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Alumni
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Alumni</DialogTitle>
                <DialogDescription>
                  Add a new alumni record to the database with their contact and professional information.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={newAlumni.name}
                      onChange={(e) => setNewAlumni({ ...newAlumni, name: e.target.value })}
                      placeholder="Enter full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newAlumni.email}
                      onChange={(e) => setNewAlumni({ ...newAlumni, email: e.target.value })}
                      placeholder="Enter email address"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={newAlumni.phone}
                      onChange={(e) => setNewAlumni({ ...newAlumni, phone: e.target.value })}
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="graduationYear">Graduation Year *</Label>
                    <Input
                      id="graduationYear"
                      type="number"
                      value={newAlumni.graduationYear}
                      onChange={(e) => setNewAlumni({ ...newAlumni, graduationYear: e.target.value })}
                      placeholder="e.g., 2020"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="degree">Degree</Label>
                    <Select
                      value={newAlumni.degree}
                      onValueChange={(value) => setNewAlumni({ ...newAlumni, degree: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select degree" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BS">Bachelor of Science (BS)</SelectItem>
                        <SelectItem value="BA">Bachelor of Arts (BA)</SelectItem>
                        <SelectItem value="MS">Master of Science (MS)</SelectItem>
                        <SelectItem value="MA">Master of Arts (MA)</SelectItem>
                        <SelectItem value="MBA">Master of Business Administration (MBA)</SelectItem>
                        <SelectItem value="JD">Juris Doctor (JD)</SelectItem>
                        <SelectItem value="PhD">Doctor of Philosophy (PhD)</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="major">Major/Field of Study</Label>
                    <Input
                      id="major"
                      value={newAlumni.major}
                      onChange={(e) => setNewAlumni({ ...newAlumni, major: e.target.value })}
                      placeholder="Enter major or field"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="company">Current Company</Label>
                    <Input
                      id="company"
                      value={newAlumni.company}
                      onChange={(e) => setNewAlumni({ ...newAlumni, company: e.target.value })}
                      placeholder="Enter company name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="position">Position/Title</Label>
                    <Input
                      id="position"
                      value={newAlumni.position}
                      onChange={(e) => setNewAlumni({ ...newAlumni, position: e.target.value })}
                      placeholder="Enter job title"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={newAlumni.location}
                      onChange={(e) => setNewAlumni({ ...newAlumni, location: e.target.value })}
                      placeholder="City, State/Country"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preferredContact">Preferred Contact Method</Label>
                    <Select
                      value={newAlumni.preferredContact}
                      onValueChange={(value) => setNewAlumni({ ...newAlumni, preferredContact: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Email">Email</SelectItem>
                        <SelectItem value="Phone">Phone</SelectItem>
                        <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                        <SelectItem value="Mail">Mail</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interests">Areas of Interest</Label>
                  <Textarea
                    id="interests"
                    value={newAlumni.interests}
                    onChange={(e) => setNewAlumni({ ...newAlumni, interests: e.target.value })}
                    placeholder="Enter interests separated by commas (e.g., Technology, Mentorship, Scholarships)"
                    rows={3}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddAlumniOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddAlumni}>Add Alumni</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Alumni</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">+12 new this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Major Donors</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
            <p className="text-xs text-muted-foreground">4.5% of total alumni</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Engagement</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78.5</div>
            <p className="text-xs text-muted-foreground">+2.3 points this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Predictions</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">234</div>
            <p className="text-xs text-muted-foreground">High-potential prospects</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Alumni Directory</CardTitle>
          <CardDescription>Search, filter, and manage your alumni network</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-2">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search alumni..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedSegment} onValueChange={setSelectedSegment}>
                <SelectTrigger className="w-48">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter by segment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Segments</SelectItem>
                  <SelectItem value="Major Donor">Major Donor</SelectItem>
                  <SelectItem value="Rising Star">Rising Star</SelectItem>
                  <SelectItem value="Engaged Supporter">Engaged Supporter</SelectItem>
                  <SelectItem value="Potential Donor">Potential Donor</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="text-sm text-muted-foreground">
              Showing {filteredAlumni.length} of {alumniData.length} alumni
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alumni List */}
      <div className="grid gap-4">
        {filteredAlumni.map((alumni) => (
          <Card key={alumni.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={alumni.avatar || "/placeholder.svg"} alt={alumni.name} />
                    <AvatarFallback>
                      {alumni.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg">{alumni.name}</h3>
                      <Badge className={segmentColors[alumni.segment]}>{alumni.segment}</Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{alumni.engagementScore}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground md:grid-cols-4">
                      <div className="flex items-center gap-1">
                        <GraduationCap className="h-3 w-3" />
                        <span>Class of {alumni.graduationYear}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="h-3 w-3" />
                        <span>{alumni.position}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{alumni.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        <span>${alumni.totalDonated.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-sm">
                        <Target className="h-3 w-3 text-green-600" />
                        <span>Giving Likelihood: {alumni.givingLikelihood}%</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar className="h-3 w-3 text-blue-600" />
                        <span>{alumni.events} events attended</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <button
                        onClick={() => handleContact(alumni, "email")}
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                      >
                        <Mail className="h-3 w-3" />
                        <span>{alumni.email}</span>
                        <ExternalLink className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => handleContact(alumni, "phone")}
                        className="flex items-center gap-1 text-green-600 hover:text-green-800 hover:underline transition-colors"
                      >
                        <Phone className="h-3 w-3" />
                        <span>{alumni.phone}</span>
                        <ExternalLink className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        View Profile
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Alumni Profile</DialogTitle>
                        <DialogDescription>Detailed information and engagement history</DialogDescription>
                      </DialogHeader>
                      <AlumniProfile alumni={alumni} />
                    </DialogContent>
                  </Dialog>
                  <Select onValueChange={(method) => handleContact(alumni, method)}>
                    <SelectTrigger asChild>
                      <Button size="sm">
                        <Mail className="mr-2 h-4 w-4" />
                        Contact
                      </Button>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Send Email</SelectItem>
                      <SelectItem value="phone">Call Phone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function AlumniProfile({ alumni }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-6">
        <Avatar className="h-20 w-20">
          <AvatarImage src={alumni.avatar || "/placeholder.svg"} alt={alumni.name} />
          <AvatarFallback className="text-lg">
            {alumni.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">{alumni.name}</h2>
            <Badge className={segmentColors[alumni.segment]}>{alumni.segment}</Badge>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>{alumni.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{alumni.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-muted-foreground" />
              <span>
                {alumni.position} at {alumni.company}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{alumni.location}</span>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="giving">Giving History</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Education</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Degree:</span>
                    <span>{alumni.degree}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Major:</span>
                    <span>{alumni.major}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Graduation:</span>
                    <span>{alumni.graduationYear}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Professional</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Company:</span>
                    <span>{alumni.company}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Position:</span>
                    <span>{alumni.position}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Location:</span>
                    <span>{alumni.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Interests & Preferences</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Areas of Interest</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {alumni.interests.map((interest, index) => (
                      <Badge key={index} variant="secondary">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Preferred Contact:</span>
                  <span>{alumni.preferredContact}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="giving" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Total Donated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${alumni.totalDonated.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">Lifetime giving</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Donations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{alumni.donationCount}</div>
                <p className="text-sm text-muted-foreground">Total donations</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Last Gift</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{alumni.lastDonation}</div>
                <p className="text-sm text-muted-foreground">Most recent</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Engagement Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Overall Score</span>
                    <span className="font-bold">{alumni.engagementScore}/100</span>
                  </div>
                  <Progress value={alumni.engagementScore} className="w-full" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Event Participation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{alumni.events}</div>
                <p className="text-sm text-muted-foreground">Events attended</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="ai-insights" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Insights</CardTitle>
              <CardDescription>Machine learning predictions and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Giving Likelihood</h4>
                    <p className="text-sm text-muted-foreground">
                      Probability of making a donation in the next 6 months
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">{alumni.givingLikelihood}%</div>
                    <Badge variant="secondary">High</Badge>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Recommended Actions</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span>Invite to upcoming alumni networking event</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      <span>Send personalized scholarship fund campaign</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-purple-500" />
                      <span>Request mentorship participation</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Optimal Contact Strategy</h4>
                  <p className="text-sm text-muted-foreground">
                    Best contacted via {alumni.preferredContact.toLowerCase()} on weekday mornings. Responds well to
                    professional development and mentorship opportunities.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
