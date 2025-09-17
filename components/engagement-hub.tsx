"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "@/hooks/use-toast"
import {
  Trophy,
  Star,
  Award,
  Target,
  Users,
  Calendar,
  Gift,
  TrendingUp,
  Crown,
  Medal,
  Zap,
  Heart,
  Handshake,
  GraduationCap,
  Building,
  Lightbulb,
  Plus,
  Send,
  Loader2,
} from "lucide-react"

// Mock data for gamification
const leaderboardData = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "/professional-woman-headshot.png",
    points: 2450,
    level: "Diamond Donor",
    badges: ["Major Donor", "Event Champion", "Mentor"],
    totalDonated: 125000,
    eventsAttended: 12,
    mentorships: 5,
    rank: 1,
    change: "+2",
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "/professional-man-headshot.png",
    points: 2180,
    level: "Platinum Supporter",
    badges: ["Tech Innovator", "Major Donor", "Alumni Ambassador"],
    totalDonated: 98000,
    eventsAttended: 8,
    mentorships: 3,
    rank: 2,
    change: "0",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    avatar: "/professional-woman-headshot.png",
    points: 1950,
    level: "Gold Advocate",
    badges: ["Legal Eagle", "Community Builder", "Rising Star"],
    totalDonated: 87000,
    eventsAttended: 15,
    mentorships: 8,
    rank: 3,
    change: "+1",
  },
  {
    id: 4,
    name: "David Park",
    avatar: "/professional-man-headshot.png",
    points: 1720,
    level: "Silver Champion",
    badges: ["Entrepreneur", "Innovation Leader", "Young Alumni"],
    totalDonated: 45000,
    eventsAttended: 6,
    mentorships: 2,
    rank: 4,
    change: "-1",
  },
  {
    id: 5,
    name: "Lisa Thompson",
    avatar: "/professional-woman-headshot.png",
    points: 1580,
    level: "Bronze Contributor",
    badges: ["Community Hero", "Volunteer", "Social Impact"],
    totalDonated: 25000,
    eventsAttended: 20,
    mentorships: 12,
    rank: 5,
    change: "+3",
  },
]

const badgeCategories = [
  {
    category: "Giving",
    icon: Gift,
    badges: [
      {
        name: "First Gift",
        description: "Made your first donation",
        icon: Heart,
        rarity: "Common",
        earned: 1247,
        total: 2847,
        color: "bg-green-100 text-green-800",
      },
      {
        name: "Generous Giver",
        description: "Donated $1,000 or more",
        icon: Star,
        rarity: "Uncommon",
        earned: 456,
        total: 2847,
        color: "bg-blue-100 text-blue-800",
      },
      {
        name: "Major Donor",
        description: "Donated $10,000 or more",
        icon: Crown,
        rarity: "Rare",
        earned: 127,
        total: 2847,
        color: "bg-purple-100 text-purple-800",
      },
      {
        name: "Philanthropist",
        description: "Donated $50,000 or more",
        icon: Trophy,
        rarity: "Legendary",
        earned: 23,
        total: 2847,
        color: "bg-yellow-100 text-yellow-800",
      },
    ],
  },
  {
    category: "Engagement",
    icon: Users,
    badges: [
      {
        name: "Event Attendee",
        description: "Attended your first alumni event",
        icon: Calendar,
        rarity: "Common",
        earned: 892,
        total: 2847,
        color: "bg-green-100 text-green-800",
      },
      {
        name: "Event Champion",
        description: "Attended 10+ events",
        icon: Medal,
        rarity: "Uncommon",
        earned: 234,
        total: 2847,
        color: "bg-blue-100 text-blue-800",
      },
      {
        name: "Alumni Ambassador",
        description: "Referred 5+ new alumni",
        icon: Handshake,
        rarity: "Rare",
        earned: 89,
        total: 2847,
        color: "bg-purple-100 text-purple-800",
      },
    ],
  },
  {
    category: "Mentorship",
    icon: GraduationCap,
    badges: [
      {
        name: "Mentor",
        description: "Mentored a current student",
        icon: Lightbulb,
        rarity: "Common",
        earned: 345,
        total: 2847,
        color: "bg-green-100 text-green-800",
      },
      {
        name: "Master Mentor",
        description: "Mentored 10+ students",
        icon: Award,
        rarity: "Rare",
        earned: 67,
        total: 2847,
        color: "bg-purple-100 text-purple-800",
      },
    ],
  },
  {
    category: "Special",
    icon: Zap,
    badges: [
      {
        name: "Founding Member",
        description: "Early supporter of the platform",
        icon: Building,
        rarity: "Legendary",
        earned: 156,
        total: 2847,
        color: "bg-yellow-100 text-yellow-800",
      },
      {
        name: "Innovation Leader",
        description: "Contributed to university innovation",
        icon: Lightbulb,
        rarity: "Epic",
        earned: 34,
        total: 2847,
        color: "bg-red-100 text-red-800",
      },
    ],
  },
]

const achievements = [
  {
    id: 1,
    title: "Scholarship Champion",
    description: "Help fund 10 student scholarships",
    progress: 7,
    target: 10,
    reward: "500 points + Exclusive badge",
    category: "Giving",
    difficulty: "Hard",
    timeLeft: "45 days",
  },
  {
    id: 2,
    title: "Network Builder",
    description: "Attend 5 networking events this year",
    progress: 3,
    target: 5,
    reward: "300 points + Ambassador status",
    category: "Engagement",
    difficulty: "Medium",
    timeLeft: "120 days",
  },
  {
    id: 3,
    title: "Mentor Master",
    description: "Mentor 3 students simultaneously",
    progress: 1,
    target: 3,
    reward: "400 points + Mentor badge",
    category: "Mentorship",
    difficulty: "Medium",
    timeLeft: "90 days",
  },
  {
    id: 4,
    title: "Giving Streak",
    description: "Make donations for 12 consecutive months",
    progress: 8,
    target: 12,
    reward: "1000 points + Loyalty badge",
    category: "Giving",
    difficulty: "Hard",
    timeLeft: "4 months",
  },
]

const engagementChallenges = [
  {
    id: 1,
    title: "Monthly Giving Challenge",
    description: "Increase monthly donations by 25%",
    participants: 234,
    prize: "$500 scholarship fund bonus",
    endDate: "2024-02-29",
    status: "Active",
  },
  {
    id: 2,
    title: "Alumni Referral Contest",
    description: "Refer the most new alumni this quarter",
    participants: 156,
    prize: "VIP event access + Recognition",
    endDate: "2024-03-31",
    status: "Active",
  },
  {
    id: 3,
    title: "Mentorship Marathon",
    description: "Collective goal: 500 mentorship hours",
    participants: 89,
    prize: "Mentorship program expansion",
    endDate: "2024-04-15",
    status: "Planning",
  },
]

const levelSystem = [
  {
    level: "Bronze Contributor",
    minPoints: 0,
    maxPoints: 499,
    color: "bg-amber-100 text-amber-800",
    benefits: ["Basic recognition", "Event invitations"],
  },
  {
    level: "Silver Champion",
    minPoints: 500,
    maxPoints: 999,
    color: "bg-gray-100 text-gray-800",
    benefits: ["Priority event access", "Quarterly updates"],
  },
  {
    level: "Gold Advocate",
    minPoints: 1000,
    maxPoints: 1999,
    color: "bg-yellow-100 text-yellow-800",
    benefits: ["VIP events", "Direct contact with leadership"],
  },
  {
    level: "Platinum Supporter",
    minPoints: 2000,
    maxPoints: 2999,
    color: "bg-slate-100 text-slate-800",
    benefits: ["Advisory board consideration", "Exclusive networking"],
  },
  {
    level: "Diamond Donor",
    minPoints: 3000,
    maxPoints: 9999,
    color: "bg-blue-100 text-blue-800",
    benefits: ["Naming opportunities", "Strategic input"],
  },
]

export function EngagementHub() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [createChallengeOpen, setCreateChallengeOpen] = useState(false)
  const [sendRewardsOpen, setSendRewardsOpen] = useState(false)
  const [isCreatingChallenge, setIsCreatingChallenge] = useState(false)
  const [isSendingRewards, setIsSendingRewards] = useState(false)
  const [selectedAlumni, setSelectedAlumni] = useState<number[]>([])

  const handleCreateChallenge = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsCreatingChallenge(true)

    const formData = new FormData(e.currentTarget)
    const challengeData = {
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      difficulty: formData.get("difficulty"),
      prize: formData.get("prize"),
      endDate: formData.get("endDate"),
      targetParticipants: formData.get("targetParticipants"),
    }

    await new Promise((resolve) => setTimeout(resolve, 2000))

    toast({
      title: "Challenge Created Successfully!",
      description: `"${challengeData.title}" has been created and is now active for alumni participation.`,
    })

    setIsCreatingChallenge(false)
    setCreateChallengeOpen(false)
  }

  const handleSendRewards = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSendingRewards(true)

    const formData = new FormData(e.currentTarget)
    const rewardData = {
      rewardType: formData.get("rewardType"),
      points: formData.get("points"),
      badge: formData.get("badge"),
      message: formData.get("message"),
      recipients: selectedAlumni.length,
    }

    await new Promise((resolve) => setTimeout(resolve, 2000))

    toast({
      title: "Rewards Sent Successfully!",
      description: `${rewardData.rewardType} rewards have been sent to ${rewardData.recipients} selected alumni.`,
    })

    setIsSendingRewards(false)
    setSendRewardsOpen(false)
    setSelectedAlumni([])
  }

  const handleAlumniSelection = (alumniId: number, checked: boolean) => {
    if (checked) {
      setSelectedAlumni((prev) => [...prev, alumniId])
    } else {
      setSelectedAlumni((prev) => prev.filter((id) => id !== alumniId))
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Engagement Hub</h1>
          <p className="text-muted-foreground">Gamification, achievements, and alumni recognition system</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={createChallengeOpen} onOpenChange={setCreateChallengeOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Create Challenge
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Create New Challenge</DialogTitle>
                <DialogDescription>
                  Design an engaging challenge to motivate alumni participation and community building.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateChallenge}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">
                      Title
                    </Label>
                    <Input
                      id="title"
                      name="title"
                      placeholder="e.g., Summer Giving Challenge"
                      className="col-span-3"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="description" className="text-right">
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      name="description"
                      placeholder="Describe the challenge objectives and rules..."
                      className="col-span-3"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="category" className="text-right">
                        Category
                      </Label>
                      <Select name="category" required>
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="giving">Giving</SelectItem>
                          <SelectItem value="engagement">Engagement</SelectItem>
                          <SelectItem value="mentorship">Mentorship</SelectItem>
                          <SelectItem value="networking">Networking</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="difficulty" className="text-right">
                        Difficulty
                      </Label>
                      <Select name="difficulty" required>
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select difficulty" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="easy">Easy</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="hard">Hard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="prize" className="text-right">
                      Prize
                    </Label>
                    <Input
                      id="prize"
                      name="prize"
                      placeholder="e.g., $1000 scholarship fund bonus"
                      className="col-span-3"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="endDate" className="text-right">
                        End Date
                      </Label>
                      <Input id="endDate" name="endDate" type="date" className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="targetParticipants" className="text-right">
                        Target
                      </Label>
                      <Input
                        id="targetParticipants"
                        name="targetParticipants"
                        type="number"
                        placeholder="100"
                        className="col-span-3"
                        required
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setCreateChallengeOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isCreatingChallenge}>
                    {isCreatingChallenge ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Challenge
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={sendRewardsOpen} onOpenChange={setSendRewardsOpen}>
            <DialogTrigger asChild>
              <Button>
                <Send className="mr-2 h-4 w-4" />
                Send Rewards
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px]">
              <DialogHeader>
                <DialogTitle>Send Rewards to Alumni</DialogTitle>
                <DialogDescription>
                  Recognize outstanding alumni contributions with points, badges, and personalized messages.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSendRewards}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="rewardType" className="text-right">
                      Reward Type
                    </Label>
                    <Select name="rewardType" required>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select reward type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="points">Points Only</SelectItem>
                        <SelectItem value="badge">Badge Only</SelectItem>
                        <SelectItem value="both">Points + Badge</SelectItem>
                        <SelectItem value="recognition">Public Recognition</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="points" className="text-right">
                        Points
                      </Label>
                      <Input id="points" name="points" type="number" placeholder="500" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="badge" className="text-right">
                        Badge
                      </Label>
                      <Select name="badge">
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select badge" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="champion">Champion</SelectItem>
                          <SelectItem value="innovator">Innovator</SelectItem>
                          <SelectItem value="mentor">Master Mentor</SelectItem>
                          <SelectItem value="donor">Major Donor</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="message" className="text-right">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Congratulations on your outstanding contribution..."
                      className="col-span-3"
                      required
                    />
                  </div>

                  {/* Alumni Selection */}
                  <div className="space-y-3">
                    <Label>Select Recipients ({selectedAlumni.length} selected)</Label>
                    <div className="max-h-48 overflow-y-auto border rounded-md p-3 space-y-2">
                      {leaderboardData.map((alumni) => (
                        <div key={alumni.id} className="flex items-center space-x-3">
                          <Checkbox
                            id={`alumni-${alumni.id}`}
                            checked={selectedAlumni.includes(alumni.id)}
                            onCheckedChange={(checked) => handleAlumniSelection(alumni.id, checked as boolean)}
                          />
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={alumni.avatar || "/placeholder.svg"} alt={alumni.name} />
                            <AvatarFallback>
                              {alumni.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{alumni.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {alumni.level} • {alumni.points} points
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setSendRewardsOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSendingRewards || selectedAlumni.length === 0}>
                    {isSendingRewards ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Rewards ({selectedAlumni.length})
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Engagement Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Participants</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,847</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,456</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Challenges</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">2 ending soon</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Engagement</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84.2%</div>
            <p className="text-xs text-muted-foreground">+5.3% increase</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="leaderboard" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="badges">Badges</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="challenges">Challenges</TabsTrigger>
          <TabsTrigger value="levels">Levels</TabsTrigger>
        </TabsList>

        <TabsContent value="leaderboard" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Alumni Leaderboard</h2>
              <p className="text-sm text-muted-foreground">Top contributors and engaged alumni</p>
            </div>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">This Week</SelectItem>
                <SelectItem value="monthly">This Month</SelectItem>
                <SelectItem value="quarterly">This Quarter</SelectItem>
                <SelectItem value="yearly">This Year</SelectItem>
                <SelectItem value="alltime">All Time</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4">
            {leaderboardData.map((alumni, index) => (
              <Card key={alumni.id} className={`${index < 3 ? "border-accent" : ""}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                            index === 0
                              ? "bg-yellow-100 text-yellow-800"
                              : index === 1
                                ? "bg-gray-100 text-gray-800"
                                : index === 2
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {index < 3 ? (
                            index === 0 ? (
                              <Crown className="h-4 w-4" />
                            ) : index === 1 ? (
                              <Medal className="h-4 w-4" />
                            ) : (
                              <Award className="h-4 w-4" />
                            )
                          ) : (
                            alumni.rank
                          )}
                        </div>
                        {alumni.change !== "0" && (
                          <Badge
                            variant={alumni.change.startsWith("+") ? "default" : "destructive"}
                            className="text-xs"
                          >
                            {alumni.change}
                          </Badge>
                        )}
                      </div>

                      <Avatar className="h-12 w-12">
                        <AvatarImage src={alumni.avatar || "/placeholder.svg"} alt={alumni.name} />
                        <AvatarFallback>
                          {alumni.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{alumni.name}</h3>
                          <Badge className="text-xs">{alumni.level}</Badge>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {alumni.badges.slice(0, 3).map((badge, badgeIndex) => (
                            <Badge key={badgeIndex} variant="secondary" className="text-xs">
                              {badge}
                            </Badge>
                          ))}
                          {alumni.badges.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{alumni.badges.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="text-right space-y-1">
                      <div className="text-2xl font-bold text-accent">{alumni.points.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">points</div>
                      <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                        <div>
                          <div className="font-medium">${(alumni.totalDonated / 1000).toFixed(0)}K</div>
                          <div>donated</div>
                        </div>
                        <div>
                          <div className="font-medium">{alumni.eventsAttended}</div>
                          <div>events</div>
                        </div>
                        <div>
                          <div className="font-medium">{alumni.mentorships}</div>
                          <div>mentees</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="badges" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Badge System</h2>
              <p className="text-sm text-muted-foreground">Recognition badges for various achievements</p>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Giving">Giving</SelectItem>
                <SelectItem value="Engagement">Engagement</SelectItem>
                <SelectItem value="Mentorship">Mentorship</SelectItem>
                <SelectItem value="Special">Special</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-6">
            {badgeCategories
              .filter((category) => selectedCategory === "all" || category.category === selectedCategory)
              .map((category, categoryIndex) => (
                <Card key={categoryIndex}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <category.icon className="h-5 w-5" />
                      {category.category} Badges
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {category.badges.map((badge, badgeIndex) => (
                        <div key={badgeIndex} className="p-4 border rounded-lg space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="p-2 rounded-lg bg-muted">
                                <badge.icon className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium text-sm">{badge.name}</h4>
                                <Badge className={`${badge.color} text-xs`}>{badge.rarity}</Badge>
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">{badge.description}</p>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Earned by alumni</span>
                              <span>
                                {badge.earned} / {badge.total}
                              </span>
                            </div>
                            <Progress value={(badge.earned / badge.total) * 100} className="h-2" />
                            <div className="text-xs text-muted-foreground">
                              {((badge.earned / badge.total) * 100).toFixed(1)}% completion
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold">Active Achievements</h2>
            <p className="text-sm text-muted-foreground">Long-term goals and milestones for alumni</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {achievements.map((achievement) => (
              <Card key={achievement.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{achievement.title}</CardTitle>
                    <Badge
                      variant={
                        achievement.difficulty === "Hard"
                          ? "destructive"
                          : achievement.difficulty === "Medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {achievement.difficulty}
                    </Badge>
                  </div>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>
                        {achievement.progress} / {achievement.target}
                      </span>
                    </div>
                    <Progress value={(achievement.progress / achievement.target) * 100} className="h-3" />
                    <div className="text-xs text-muted-foreground">
                      {Math.round((achievement.progress / achievement.target) * 100)}% complete
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Reward</div>
                      <div className="font-medium">{achievement.reward}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Time Left</div>
                      <div className="font-medium">{achievement.timeLeft}</div>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="challenges" className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold">Engagement Challenges</h2>
            <p className="text-sm text-muted-foreground">Community challenges and competitions</p>
          </div>

          <div className="grid gap-4">
            {engagementChallenges.map((challenge) => (
              <Card key={challenge.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-lg">{challenge.title}</h3>
                        <Badge variant={challenge.status === "Active" ? "default" : "secondary"}>
                          {challenge.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{challenge.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-blue-600" />
                          <span>{challenge.participants} participants</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-green-600" />
                          <span>Ends {challenge.endDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div className="text-sm text-muted-foreground">Prize</div>
                      <div className="font-semibold">{challenge.prize}</div>
                      <Button size="sm" disabled={challenge.status !== "Active"}>
                        {challenge.status === "Active" ? "Join Challenge" : "Coming Soon"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="levels" className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold">Level System</h2>
            <p className="text-sm text-muted-foreground">Alumni recognition levels and benefits</p>
          </div>

          <div className="space-y-4">
            {levelSystem.map((level, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className={level.color}>{level.level}</Badge>
                        <span className="text-sm text-muted-foreground">
                          {level.minPoints} - {level.maxPoints === 9999 ? "∞" : level.maxPoints} points
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {level.benefits.map((benefit, benefitIndex) => (
                          <Badge key={benefitIndex} variant="outline" className="text-xs">
                            {benefit}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Alumni at this level</div>
                      <div className="text-2xl font-bold">
                        {
                          leaderboardData.filter(
                            (alumni) => alumni.points >= level.minPoints && alumni.points <= level.maxPoints,
                          ).length
                        }
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
