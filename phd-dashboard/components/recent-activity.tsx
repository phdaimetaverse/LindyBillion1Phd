"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  BookOpen,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Star
} from "lucide-react"
import { formatDistanceToNow } from "date-fns"

const recentReviews = [
  {
    id: "LR-2024-001",
    title: "Machine Learning Applications in Healthcare Diagnostics",
    author: "Dr. Sarah Chen",
    institution: "Stanford University",
    status: "completed",
    citations: 247,
    quality: 9.2,
    completedAt: new Date(2024, 8, 4, 14, 30),
    field: "Medicine"
  },
  {
    id: "LR-2024-002", 
    title: "Quantum Computing: Current State and Future Prospects",
    author: "Prof. Michael Rodriguez",
    institution: "MIT",
    status: "in-progress",
    citations: 189,
    quality: null,
    completedAt: null,
    field: "Computer Science"
  },
  {
    id: "LR-2024-003",
    title: "Climate Change Impact on Marine Ecosystems",
    author: "Dr. Emma Thompson",
    institution: "Oxford University",
    status: "completed",
    citations: 312,
    quality: 9.7,
    completedAt: new Date(2024, 8, 3, 16, 45),
    field: "Environmental Science"
  },
  {
    id: "LR-2024-004",
    title: "Neural Networks in Natural Language Processing",
    author: "Dr. James Park",
    institution: "Carnegie Mellon",
    status: "review",
    citations: 156,
    quality: null,
    completedAt: null,
    field: "Computer Science"
  },
  {
    id: "LR-2024-005",
    title: "Sustainable Energy Solutions for Urban Development",
    author: "Prof. Lisa Wang",
    institution: "UC Berkeley",
    status: "completed",
    citations: 203,
    quality: 8.9,
    completedAt: new Date(2024, 8, 2, 11, 20),
    field: "Engineering"
  }
]

const topPerformers = [
  {
    name: "Dr. Sarah Chen",
    institution: "Stanford University",
    reviews: 12,
    avgQuality: 9.4,
    totalCitations: 2847,
    avatar: "/api/placeholder/40/40"
  },
  {
    name: "Prof. Michael Rodriguez", 
    institution: "MIT",
    reviews: 8,
    avgQuality: 9.1,
    totalCitations: 2156,
    avatar: "/api/placeholder/40/40"
  },
  {
    name: "Dr. Emma Thompson",
    institution: "Oxford University", 
    reviews: 15,
    avgQuality: 9.6,
    totalCitations: 3421,
    avatar: "/api/placeholder/40/40"
  },
  {
    name: "Dr. James Park",
    institution: "Carnegie Mellon",
    reviews: 6,
    avgQuality: 8.8,
    totalCitations: 1789,
    avatar: "/api/placeholder/40/40"
  }
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100"><CheckCircle className="w-3 h-3 mr-1" />Completed</Badge>
    case "in-progress":
      return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100"><Clock className="w-3 h-3 mr-1" />In Progress</Badge>
    case "review":
      return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100"><AlertCircle className="w-3 h-3 mr-1" />Under Review</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export function RecentActivity() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Recent Literature Reviews */}
      <Card className="lg:col-span-2 premium-shadow border-0 bg-card/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Recent Literature Reviews
          </CardTitle>
          <Button variant="outline" size="sm" className="bg-muted/50 border-0">
            View All
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Review</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Citations</TableHead>
                  <TableHead>Quality</TableHead>
                  <TableHead>Completed</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentReviews.map((review) => (
                  <TableRow key={review.id} className="hover:bg-muted/30">
                    <TableCell>
                      <div className="space-y-1">
                        <p className="font-medium text-sm leading-tight">{review.title}</p>
                        <p className="text-xs text-muted-foreground">{review.id}</p>
                        <Badge variant="outline" className="text-xs">
                          {review.field}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <p className="font-medium text-sm">{review.author}</p>
                        <p className="text-xs text-muted-foreground">{review.institution}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(review.status)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-muted-foreground" />
                        <span className="font-medium">{review.citations}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {review.quality ? (
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          <span className="font-medium">{review.quality}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {review.completedAt ? (
                        <span className="text-sm text-muted-foreground">
                          {formatDistanceToNow(review.completedAt, { addSuffix: true })}
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-sm">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Top Performers */}
      <Card className="premium-shadow border-0 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Top Performers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            <div className="space-y-4">
              {topPerformers.map((performer, index) => (
                <div key={performer.name} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={performer.avatar} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                          {performer.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {index < 3 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-primary-foreground">
                            {index + 1}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{performer.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{performer.institution}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {performer.reviews} reviews
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          <span className="text-xs font-medium">{performer.avgQuality}</span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {performer.totalCitations.toLocaleString()} citations
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
