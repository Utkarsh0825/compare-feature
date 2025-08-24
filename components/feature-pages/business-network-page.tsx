"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Users, 
  MessageCircle, 
  Calendar, 
  Star, 
  Target, 
  Eye,
  BarChart3,
  Zap,
  User,
  Clock,
  Award,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  MapPin,
  Building
} from "lucide-react"
import { getAllDiagnosticProgress } from "@/lib/dashboard-tracking"
import { getActivities } from "@/lib/activity-manager"

interface BusinessNetworkPageProps {
  onBack: () => void
}

export default function BusinessNetworkPage({ onBack }: BusinessNetworkPageProps) {
  const [networkData, setNetworkData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<string>('mentors')

  useEffect(() => {
    generateNetworkData()
  }, [])

  const generateNetworkData = () => {
    const diagnostics = getAllDiagnosticProgress()
    const activities = getActivities()
    
    // Calculate user's business profile
    const currentScores = diagnostics.map(d => d.latestScore || 0)
    const averageScore = currentScores.length > 0 ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length : 0
    
    // Generate mentor recommendations
    const mentors = [
      {
        id: 1,
        name: 'Sarah Johnson',
        title: 'CEO & Founder',
        company: 'TechFlow Solutions',
        industry: 'Technology',
        experience: '15 years',
        rating: 4.9,
        reviews: 127,
        specialties: ['Data Management', 'Financial Health', 'Marketing'],
        availability: 'Available',
        location: 'San Francisco, CA',
        avatar: 'Sarah',
        matchScore: 95,
        lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        name: 'Michael Chen',
        title: 'Business Consultant',
        company: 'Growth Partners',
        industry: 'Consulting',
        experience: '12 years',
        rating: 4.8,
        reviews: 89,
        specialties: ['Strategic Planning', 'Operational Efficiency'],
        availability: 'Available',
        location: 'New York, NY',
        avatar: 'Michael',
        matchScore: 87,
        lastActive: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        name: 'Emily Rodriguez',
        title: 'Marketing Director',
        company: 'Digital Dynamics',
        industry: 'Marketing',
        experience: '8 years',
        rating: 4.7,
        reviews: 156,
        specialties: ['Marketing Effectiveness', 'Customer Acquisition'],
        availability: 'Available',
        location: 'Austin, TX',
        avatar: 'Emily',
        matchScore: 82,
        lastActive: new Date(Date.now() - 30 * 60 * 1000).toISOString()
      },
      {
        id: 4,
        name: 'David Thompson',
        title: 'Operations Manager',
        company: 'Efficiency Pro',
        industry: 'Manufacturing',
        experience: '10 years',
        rating: 4.6,
        reviews: 73,
        specialties: ['Operational Efficiency'],
        availability: 'Available',
        location: 'Chicago, IL',
        avatar: 'David',
        matchScore: 78,
        lastActive: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
      }
    ]
    
    // Generate peer connections
    const peers = [
      {
        id: 1,
        name: 'Alex Kim',
        company: 'StartupXYZ',
        industry: 'Technology',
        size: 'Small (5-10 employees)',
        score: 85,
        commonAreas: ['Data Management', 'Financial Health'],
        location: 'Seattle, WA',
        avatar: '👨‍💻',
        lastActive: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        connectionStrength: 'Strong'
      },
      {
        id: 2,
        name: 'Lisa Wang',
        company: 'InnovateCorp',
        industry: 'Technology',
        size: 'Small (1-5 employees)',
        score: 78,
        commonAreas: ['Marketing Effectiveness'],
        location: 'Boston, MA',
        avatar: 'Lisa',
        lastActive: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        connectionStrength: 'Medium'
      },
      {
        id: 3,
        name: 'James Wilson',
        company: 'GrowthLab',
        industry: 'Consulting',
        size: 'Small (5-10 employees)',
        score: 92,
        commonAreas: ['Strategic Planning', 'Operational Efficiency'],
        location: 'Denver, CO',
        avatar: 'James',
        lastActive: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        connectionStrength: 'Strong'
      }
    ]
    
    // Generate networking events
    const events = [
      {
        id: 1,
        title: 'Small Business Growth Summit',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        time: '2:00 PM - 5:00 PM EST',
        type: 'Virtual',
        attendees: 45,
        maxAttendees: 50,
        description: 'Join fellow small business owners for insights on scaling operations and improving efficiency.',
        topics: ['Operational Efficiency', 'Strategic Planning', 'Financial Health'],
        host: 'Business Growth Network',
        registrationDeadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        title: 'Data Management Best Practices',
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        time: '1:00 PM - 3:00 PM EST',
        type: 'Virtual',
        attendees: 28,
        maxAttendees: 40,
        description: 'Learn from experts about implementing effective data management strategies.',
        topics: ['Data Management', 'Technology Integration'],
        host: 'Tech Business Association',
        registrationDeadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        title: 'Marketing Mastery Workshop',
        date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
        time: '10:00 AM - 4:00 PM EST',
        type: 'Hybrid',
        attendees: 67,
        maxAttendees: 80,
        description: 'Hands-on workshop covering modern marketing strategies for small businesses.',
        topics: ['Marketing Effectiveness', 'Customer Acquisition'],
        host: 'Digital Marketing Institute',
        registrationDeadline: new Date(Date.now() + 19 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]
    
    // Generate group challenges
    const challenges = [
      {
        id: 1,
        title: '30-Day Data Hygiene Challenge',
        description: 'Improve your data management practices with daily tasks and peer support.',
        participants: 23,
        maxParticipants: 30,
        startDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        duration: '30 days',
        rewards: ['Certificate of Completion', 'Peer Recognition', 'Expert Consultation'],
        progress: 0,
        status: 'Upcoming'
      },
      {
        id: 2,
        title: 'Financial Health Sprint',
        description: 'Two-week intensive focus on improving financial management and planning.',
        participants: 18,
        maxParticipants: 25,
        startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        duration: '14 days',
        rewards: ['Financial Assessment Report', 'Peer Recognition'],
        progress: 35,
        status: 'Active'
      },
      {
        id: 3,
        title: 'Marketing Innovation Contest',
        description: 'Compete with peers to create the most innovative marketing strategy.',
        participants: 12,
        maxParticipants: 20,
        startDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
        duration: '21 days',
        rewards: ['Marketing Consultation', 'Peer Recognition', 'Implementation Support'],
        progress: 0,
        status: 'Upcoming'
      }
    ]
    
    // Generate network statistics
    const networkStats = {
      totalConnections: peers.length,
      activeMentors: mentors.length,
      upcomingEvents: events.length,
      activeChallenges: challenges.filter(c => c.status === 'Active').length,
      networkScore: 85,
      engagementRate: 78,
      lastActivity: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    }
    
    // Generate recommendations
    const recommendations = [
      {
        type: 'mentor',
        title: 'Connect with Sarah Johnson',
        description: 'Perfect match for your data management and financial health focus areas',
        action: 'Schedule consultation',
        impact: 'High'
      },
      {
        type: 'event',
        title: 'Join Small Business Growth Summit',
        description: 'Great opportunity to network and learn from industry experts',
        action: 'Register for event',
        impact: 'Medium'
      },
      {
        type: 'challenge',
        title: 'Participate in Data Hygiene Challenge',
        description: 'Build habits and connect with peers working on similar goals',
        action: 'Join challenge',
        impact: 'High'
      }
    ]
    
    const data = {
      mentors,
      peers,
      events,
      challenges,
      networkStats,
      recommendations,
      currentScore: averageScore,
      totalTools: diagnostics.length,
      completedTools: diagnostics.filter(d => d.completed).length
    }
    
    setNetworkData(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Building your business network...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button onClick={onBack} variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Features
              </Button>
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <Users className="w-6 h-6 text-teal-600" />
                  Business Network
                </h1>
                <p className="text-muted-foreground">Connect with mentors, peers, and industry experts</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {networkData?.networkStats.totalConnections} Connections
              </Badge>
              <div className="text-right">
                <p className="text-sm font-medium">{networkData?.networkStats.networkScore}</p>
                <p className="text-xs text-muted-foreground">Network Score</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Network Overview */}
            <Card className="bg-gradient-to-br from-teal-50 to-blue-50 border-teal-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-teal-600" />
                  Your Business Network
                </CardTitle>
                <CardDescription>
                  Overview of your connections, mentors, and networking opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Connections</p>
                    <p className="text-3xl font-bold text-blue-600">{networkData?.networkStats.totalConnections}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Mentors</p>
                    <p className="text-3xl font-bold text-green-600">{networkData?.networkStats.activeMentors}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Events</p>
                    <p className="text-3xl font-bold text-purple-600">{networkData?.networkStats.upcomingEvents}</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Engagement</p>
                    <p className="text-3xl font-bold text-orange-600">{networkData?.networkStats.engagementRate}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mentors */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-600" />
                  Recommended Mentors
                </CardTitle>
                <CardDescription>
                  Expert mentors matched to your business needs and goals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {networkData?.mentors.map((mentor: any, index: number) => (
                    <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                                             <div className="flex items-center gap-3">
                         <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                           <span className="text-lg font-bold text-teal-600">{mentor.avatar.charAt(0)}</span>
                         </div>
                        <div>
                          <h4 className="font-medium">{mentor.name}</h4>
                          <p className="text-sm text-muted-foreground">{mentor.title} at {mentor.company}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span className="text-sm font-medium">{mentor.rating}</span>
                              <span className="text-xs text-muted-foreground">({mentor.reviews})</span>
                            </div>
                            <Badge variant="outline">{mentor.industry}</Badge>
                            <Badge variant="secondary">{mentor.experience}</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap gap-1 mb-2">
                          {mentor.specialties.map((specialty: string, sIndex: number) => (
                            <Badge key={sIndex} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{mentor.location}</span>
                          <span>•</span>
                          <span>Match: {mentor.matchScore}%</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Message
                        </Button>
                        <Button size="sm">
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Networking Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  Upcoming Events
                </CardTitle>
                <CardDescription>
                  Join virtual and in-person events to expand your network
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {networkData?.events.map((event: any, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium">{event.title}</h4>
                          <p className="text-sm text-muted-foreground">{event.description}</p>
                        </div>
                        <Badge variant={event.type === 'Virtual' ? 'default' : 'secondary'}>
                          {event.type}
                        </Badge>
                      </div>
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(event.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{event.attendees}/{event.maxAttendees} attendees</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {event.topics.map((topic: string, tIndex: number) => (
                            <Badge key={tIndex} variant="outline" className="text-xs">
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Hosted by {event.host}</span>
                        <Button size="sm">
                          Register
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Peer Connections */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Peer Connections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {networkData?.peers.map((peer: any, index: number) => (
                                         <div key={index} className="flex items-center gap-3 p-2 border rounded-lg">
                       <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                         <span className="text-sm font-bold text-blue-600">{peer.avatar.charAt(0)}</span>
                       </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{peer.name}</h4>
                          <Badge variant={peer.connectionStrength === 'Strong' ? 'default' : 'secondary'}>
                            {peer.connectionStrength}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{peer.company}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>Score: {peer.score}%</span>
                          <span>•</span>
                          <span>{peer.size}</span>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Group Challenges */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-orange-600" />
                  Group Challenges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {networkData?.challenges.map((challenge: any, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{challenge.title}</h4>
                        <Badge variant={challenge.status === 'Active' ? 'default' : 'secondary'}>
                          {challenge.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{challenge.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Participants:</span>
                          <span>{challenge.participants}/{challenge.maxParticipants}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Duration:</span>
                          <span>{challenge.duration}</span>
                        </div>
                        {challenge.status === 'Active' && (
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-sm">
                              <span>Progress:</span>
                              <span>{challenge.progress}%</span>
                            </div>
                            <Progress value={challenge.progress} className="h-2" />
                          </div>
                        )}
                        <Button size="sm" className="w-full">
                          {challenge.status === 'Active' ? 'Continue' : 'Join Challenge'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    <Users className="w-4 h-4 mr-2" />
                    Find New Connections
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Browse Events
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Star className="w-4 h-4 mr-2" />
                    Request Mentorship
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Target className="w-4 h-4 mr-2" />
                    Join Challenges
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {networkData?.recommendations.map((rec: any, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={rec.impact === 'High' ? 'destructive' : 'secondary'}>
                          {rec.impact} Impact
                        </Badge>
                        <span className="font-medium">{rec.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{rec.description}</p>
                      <p className="text-sm font-medium text-blue-800">{rec.action}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
