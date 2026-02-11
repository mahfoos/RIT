"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, FileText, BookMarked, MessageSquare, BarChart3, LogOut, Menu, X, Home, DollarSign, ArrowLeft } from "lucide-react"
import { SAMPLE_COURSES, SAMPLE_LESSONS, SAMPLE_ASSIGNMENTS, SAMPLE_QUIZZES, SAMPLE_GRADES, SAMPLE_DISCUSSIONS, SAMPLE_HOSTELS, SAMPLE_HOSTEL_REQUESTS, SAMPLE_PAYMENTS, SAMPLE_FEE_STRUCTURE } from "@/lib/sample-data"
import Image from "next/image"

interface StudentDashboardProps {
  currentUser: any
  onLogout: () => void
}

export default function StudentDashboard({ currentUser, onLogout }: StudentDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("courses")
  const [showHostelForm, setShowHostelForm] = useState(false)
  const [hostelFormData, setHostelFormData] = useState({
    hostelId: "",
    roomType: "Shared",
    studentName: currentUser.name,
    studentId: currentUser.id,
    nic: "",
    address: "",
    city: "",
    district: "",
    phoneNumber: "",
    guardianName: "",
    guardianPhone: "",
    guardianRelation: "",
    medicalConditions: "",
    specialRequirements: "",
  })

  const courseLessons = SAMPLE_LESSONS.filter(l => l.courseId === selectedCourse)
  const courseAssignments = SAMPLE_ASSIGNMENTS.filter(a => a.courseId === selectedCourse)
  const courseQuizzes = SAMPLE_QUIZZES.filter(q => q.courseId === selectedCourse)
  const courseDiscussions = SAMPLE_DISCUSSIONS.filter(d => d.courseId === selectedCourse)

  const handleEnrollCourse = (courseId: string) => {
    setSelectedCourse(courseId)
    setActiveTab("lessons")
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-0"} bg-sidebar-background text-sidebar-foreground transition-all duration-300 border-r border-sidebar-border flex flex-col fixed md:relative md:w-64 h-screen z-40`}>
        <div className="p-6 border-b border-sidebar-border flex justify-between items-center">
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-sidebar-primary truncate">RIT Kinniya</h1>
            <p className="text-xs text-sidebar-foreground/70 truncate">Rapa Institute of Technology</p>
          </div>
          <button className="md:hidden ml-2" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab("courses")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "courses" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5" />
              <span>My Courses</span>
            </div>
          </button>
          {selectedCourse && (
            <>
              <button
                onClick={() => setActiveTab("lessons")}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ml-4 ${
                  activeTab === "lessons" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <BookMarked className="w-4 h-4" />
                  <span className="text-sm">Lessons</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab("assignments")}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ml-4 ${
                  activeTab === "assignments" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4" />
                  <span className="text-sm">Assignments</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab("quizzes")}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ml-4 ${
                  activeTab === "quizzes" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-4 h-4" />
                  <span className="text-sm">Quizzes</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab("discussions")}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ml-4 ${
                  activeTab === "discussions" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-sm">Discussions</span>
                </div>
              </button>
            </>
          )}
          <button
            onClick={() => setActiveTab("grades")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "grades" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5" />
              <span>My Grades</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("hostel")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "hostel" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <Home className="w-5 h-5" />
              <span>Hostel</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("fees")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "fees" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <DollarSign className="w-5 h-5" />
              <span>Fees & Payments</span>
            </div>
          </button>
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-4">
          <div className="flex items-center gap-3">
            <img src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} className="w-10 h-10 rounded-full" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{currentUser.name}</p>
              <p className="text-xs text-sidebar-foreground/70 truncate">{currentUser.email}</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full justify-start text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent bg-transparent"
            onClick={onLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Top Bar */}
        <header className="bg-card border-b border-border sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            <button className="md:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-foreground">Student Dashboard</h2>
            <div className="w-10" />
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6">
          {activeTab === "courses" && (
            <div>
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-4">My Courses</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {SAMPLE_COURSES.map(course => (
                    <Card key={course.id} className="hover:shadow-lg transition-shadow">
                      <div className="relative h-40 overflow-hidden rounded-t-lg">
                        <Image
                          src={course.thumbnail || "/placeholder.svg"}
                          alt={course.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardHeader>
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <CardDescription>{course.instructor}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{course.description}</p>
                        <div className="mb-4">
                          <div className="flex justify-between text-xs mb-2">
                            <span>Progress</span>
                            <span>{course.progress}%</span>
                          </div>
                          <div className="w-full bg-secondary rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: `${course.progress}%` }} />
                          </div>
                        </div>
                        <Button
                          className="w-full"
                          onClick={() => handleEnrollCourse(course.id)}
                          variant={selectedCourse === course.id ? "default" : "outline"}
                        >
                          {selectedCourse === course.id ? "Viewing Course" : "View Course"}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "lessons" && selectedCourse && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Lessons</h3>
              <div className="space-y-4">
                {courseLessons.map(lesson => (
                  <Card key={lesson.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <BookMarked className="w-5 h-5" />
                            {lesson.title}
                          </CardTitle>
                          <CardDescription>{lesson.content}</CardDescription>
                        </div>
                        {lesson.completed && <span className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 px-3 py-1 rounded-full text-xs font-semibold">Completed</span>}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-muted-foreground">
                          <span className="mr-4">Type: {lesson.type}</span>
                          <span>Duration: {lesson.duration}</span>
                        </div>
                        <Button variant="outline">View Lesson</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "assignments" && selectedCourse && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Assignments</h3>
              <div className="space-y-4">
                {courseAssignments.map(assignment => (
                  <Card key={assignment.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            {assignment.title}
                          </CardTitle>
                          <CardDescription>{assignment.description}</CardDescription>
                        </div>
                        <div className="text-right">
                          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            assignment.status === "submitted" ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100" : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                          }`}>
                            {assignment.status}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Due Date</p>
                          <p className="font-semibold">{assignment.dueDate}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Points</p>
                          <p className="font-semibold">{assignment.points}</p>
                        </div>
                        {assignment.score !== null && (
                          <div>
                            <p className="text-xs text-muted-foreground">Score</p>
                            <p className="font-semibold text-green-600 dark:text-green-400">{assignment.score}</p>
                          </div>
                        )}
                      </div>
                      {assignment.feedback && <p className="text-sm bg-blue-50 dark:bg-blue-900/20 p-3 rounded mb-3 italic">{assignment.feedback}</p>}
                      <Button variant="outline">View Details</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "quizzes" && selectedCourse && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Quizzes</h3>
              <div className="space-y-4">
                {courseQuizzes.map(quiz => (
                  <Card key={quiz.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{quiz.title}</CardTitle>
                          <CardDescription>{quiz.description}</CardDescription>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          quiz.status === "completed" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100"
                        }`}>
                          {quiz.status}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Questions</p>
                          <p className="font-semibold">{quiz.questions}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Time Limit</p>
                          <p className="font-semibold">{quiz.timeLimit} min</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Passing Score</p>
                          <p className="font-semibold">{quiz.passingScore}%</p>
                        </div>
                        {quiz.score !== null && (
                          <div>
                            <p className="text-xs text-muted-foreground">Your Score</p>
                            <p className="font-semibold text-green-600 dark:text-green-400">{quiz.score}%</p>
                          </div>
                        )}
                      </div>
                      <Button className="mt-4">{quiz.status === "completed" ? "Retake Quiz" : "Start Quiz"}</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "discussions" && selectedCourse && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Course Discussions</h3>
              <Button className="mb-4">New Discussion</Button>
              <div className="space-y-4">
                {courseDiscussions.map(discussion => (
                  <Card key={discussion.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <MessageSquare className="w-5 h-5" />
                            {discussion.title}
                          </CardTitle>
                          <CardDescription>by {discussion.author}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center text-sm text-muted-foreground">
                        <div className="space-x-4">
                          <span>{discussion.replies} replies</span>
                          <span>{discussion.views} views</span>
                        </div>
                        <Button variant="outline" size="sm">
                          View Discussion
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "hostel" && (
            <div>
              {!showHostelForm ? (
                <>
                  <h3 className="text-2xl font-bold mb-4">Hostel & Accommodation</h3>

                  <Card className="mb-6">
                    <CardHeader>
                      <CardTitle>My Hostel Request Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {SAMPLE_HOSTEL_REQUESTS.filter(r => r.studentId === currentUser.id).map(request => (
                        <div key={request.id} className="p-4 bg-secondary rounded-lg mb-3">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold">{request.hostelName}</p>
                              <p className="text-sm text-muted-foreground">Room Type: {request.roomType}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              request.status === "approved" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" :
                              request.status === "pending" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100" :
                              "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                            }`}>
                              {request.status}
                            </span>
                          </div>
                          <div className="text-sm">
                            <p className="text-muted-foreground">Request Date: {request.requestDate}</p>
                            {request.roomAssigned && <p className="text-green-600 dark:text-green-400 font-semibold mt-2">Assigned Room: {request.roomAssigned}</p>}
                            {request.reason && <p className="text-destructive mt-2">Reason: {request.reason}</p>}
                          </div>
                        </div>
                      ))}
                      {SAMPLE_HOSTEL_REQUESTS.filter(r => r.studentId === currentUser.id).length === 0 && (
                        <p className="text-muted-foreground text-center py-4">No hostel requests yet</p>
                      )}
                    </CardContent>
                  </Card>

                  <h4 className="text-xl font-bold mb-4">Available Hostels</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SAMPLE_HOSTELS.map(hostel => (
                      <Card key={hostel.id}>
                        <CardHeader>
                          <CardTitle className="flex items-center justify-between">
                            <span>{hostel.name}</span>
                            <span className="text-sm font-normal px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">
                              {hostel.type}
                            </span>
                          </CardTitle>
                          <CardDescription>
                            {hostel.facilities.slice(0, 3).join(", ")}
                            {hostel.facilities.length > 3 && ` +${hostel.facilities.length - 3} more`}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Availability</span>
                              <span className="font-semibold">{hostel.capacity - hostel.currentOccupancy} spots left</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: `${(hostel.currentOccupancy/hostel.capacity)*100}%` }} />
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Fee per semester</span>
                              <span className="font-bold text-primary">LKR {hostel.fees.toLocaleString()}</span>
                            </div>
                            <Button
                              className="w-full mt-2"
                              onClick={() => {
                                setHostelFormData({...hostelFormData, hostelId: hostel.id})
                                setShowHostelForm(true)
                              }}
                            >
                              Request Accommodation
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </>
              ) : (
                <div>
                  <Button variant="outline" onClick={() => setShowHostelForm(false)} className="mb-4">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Hostels
                  </Button>

                  <Card>
                    <CardHeader>
                      <CardTitle>Hostel Accommodation Application</CardTitle>
                      <CardDescription>Please fill in all required information for hostel accommodation request</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form className="space-y-6">
                        {/* Personal Information */}
                        <div>
                          <h4 className="font-semibold mb-4 text-lg">Personal Information</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="studentName">Full Name</Label>
                              <Input id="studentName" value={hostelFormData.studentName} disabled className="bg-secondary" />
                            </div>
                            <div>
                              <Label htmlFor="studentId">Student ID</Label>
                              <Input id="studentId" value={hostelFormData.studentId} disabled className="bg-secondary" />
                            </div>
                            <div>
                              <Label htmlFor="nic">NIC Number *</Label>
                              <Input
                                id="nic"
                                placeholder="e.g., 200012345678 or 991234567V"
                                value={hostelFormData.nic}
                                onChange={(e) => setHostelFormData({...hostelFormData, nic: e.target.value})}
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="phoneNumber">Mobile Number *</Label>
                              <Input
                                id="phoneNumber"
                                placeholder="e.g., 077 123 4567"
                                value={hostelFormData.phoneNumber}
                                onChange={(e) => setHostelFormData({...hostelFormData, phoneNumber: e.target.value})}
                                required
                              />
                            </div>
                          </div>
                        </div>

                        {/* Address Information */}
                        <div>
                          <h4 className="font-semibold mb-4 text-lg">Permanent Address</h4>
                          <div className="grid grid-cols-1 gap-4">
                            <div>
                              <Label htmlFor="address">Address *</Label>
                              <Textarea
                                id="address"
                                placeholder="Enter your permanent address"
                                value={hostelFormData.address}
                                onChange={(e) => setHostelFormData({...hostelFormData, address: e.target.value})}
                                required
                              />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="city">City *</Label>
                                <Input
                                  id="city"
                                  placeholder="e.g., Colombo, Kandy, Jaffna"
                                  value={hostelFormData.city}
                                  onChange={(e) => setHostelFormData({...hostelFormData, city: e.target.value})}
                                  required
                                />
                              </div>
                              <div>
                                <Label htmlFor="district">District *</Label>
                                <Select value={hostelFormData.district} onValueChange={(value) => setHostelFormData({...hostelFormData, district: value})}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select District" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Ampara">Ampara</SelectItem>
                                    <SelectItem value="Anuradhapura">Anuradhapura</SelectItem>
                                    <SelectItem value="Badulla">Badulla</SelectItem>
                                    <SelectItem value="Batticaloa">Batticaloa</SelectItem>
                                    <SelectItem value="Colombo">Colombo</SelectItem>
                                    <SelectItem value="Galle">Galle</SelectItem>
                                    <SelectItem value="Gampaha">Gampaha</SelectItem>
                                    <SelectItem value="Hambantota">Hambantota</SelectItem>
                                    <SelectItem value="Jaffna">Jaffna</SelectItem>
                                    <SelectItem value="Kalutara">Kalutara</SelectItem>
                                    <SelectItem value="Kandy">Kandy</SelectItem>
                                    <SelectItem value="Kegalle">Kegalle</SelectItem>
                                    <SelectItem value="Kilinochchi">Kilinochchi</SelectItem>
                                    <SelectItem value="Kurunegala">Kurunegala</SelectItem>
                                    <SelectItem value="Mannar">Mannar</SelectItem>
                                    <SelectItem value="Matale">Matale</SelectItem>
                                    <SelectItem value="Matara">Matara</SelectItem>
                                    <SelectItem value="Monaragala">Monaragala</SelectItem>
                                    <SelectItem value="Mullaitivu">Mullaitivu</SelectItem>
                                    <SelectItem value="Nuwara Eliya">Nuwara Eliya</SelectItem>
                                    <SelectItem value="Polonnaruwa">Polonnaruwa</SelectItem>
                                    <SelectItem value="Puttalam">Puttalam</SelectItem>
                                    <SelectItem value="Ratnapura">Ratnapura</SelectItem>
                                    <SelectItem value="Trincomalee">Trincomalee</SelectItem>
                                    <SelectItem value="Vavuniya">Vavuniya</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Guardian/Emergency Contact */}
                        <div>
                          <h4 className="font-semibold mb-4 text-lg">Guardian / Emergency Contact</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="guardianName">Guardian Name *</Label>
                              <Input
                                id="guardianName"
                                placeholder="Full name of parent/guardian"
                                value={hostelFormData.guardianName}
                                onChange={(e) => setHostelFormData({...hostelFormData, guardianName: e.target.value})}
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="guardianPhone">Guardian Phone Number *</Label>
                              <Input
                                id="guardianPhone"
                                placeholder="e.g., 077 123 4567"
                                value={hostelFormData.guardianPhone}
                                onChange={(e) => setHostelFormData({...hostelFormData, guardianPhone: e.target.value})}
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="guardianRelation">Relationship *</Label>
                              <Select value={hostelFormData.guardianRelation} onValueChange={(value) => setHostelFormData({...hostelFormData, guardianRelation: value})}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select Relationship" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Father">Father</SelectItem>
                                  <SelectItem value="Mother">Mother</SelectItem>
                                  <SelectItem value="Guardian">Guardian</SelectItem>
                                  <SelectItem value="Sibling">Sibling</SelectItem>
                                  <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        {/* Accommodation Preferences */}
                        <div>
                          <h4 className="font-semibold mb-4 text-lg">Accommodation Preferences</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="hostel">Preferred Hostel *</Label>
                              <Select value={hostelFormData.hostelId} onValueChange={(value) => setHostelFormData({...hostelFormData, hostelId: value})}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select Hostel" />
                                </SelectTrigger>
                                <SelectContent>
                                  {SAMPLE_HOSTELS.map(hostel => (
                                    <SelectItem key={hostel.id} value={hostel.id}>
                                      {hostel.name} ({hostel.type}) - LKR {hostel.fees.toLocaleString()}/semester
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="roomType">Room Type *</Label>
                              <Select value={hostelFormData.roomType} onValueChange={(value) => setHostelFormData({...hostelFormData, roomType: value})}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select Room Type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Shared">Shared (4 persons)</SelectItem>
                                  <SelectItem value="Double">Double (2 persons)</SelectItem>
                                  <SelectItem value="Single">Single (1 person)</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        {/* Additional Information */}
                        <div>
                          <h4 className="font-semibold mb-4 text-lg">Additional Information</h4>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="medicalConditions">Medical Conditions (if any)</Label>
                              <Textarea
                                id="medicalConditions"
                                placeholder="Please mention any medical conditions, allergies, or medications"
                                value={hostelFormData.medicalConditions}
                                onChange={(e) => setHostelFormData({...hostelFormData, medicalConditions: e.target.value})}
                              />
                            </div>
                            <div>
                              <Label htmlFor="specialRequirements">Special Requirements</Label>
                              <Textarea
                                id="specialRequirements"
                                placeholder="Any special requirements or preferences (e.g., dietary restrictions, accessibility needs)"
                                value={hostelFormData.specialRequirements}
                                onChange={(e) => setHostelFormData({...hostelFormData, specialRequirements: e.target.value})}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Submit Button */}
                        <div className="flex gap-4">
                          <Button type="button" variant="outline" onClick={() => setShowHostelForm(false)} className="flex-1">
                            Cancel
                          </Button>
                          <Button type="submit" className="flex-1">
                            Submit Application
                          </Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          )}

          {activeTab === "fees" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Fees & Payments</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Due</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">
                      LKR {SAMPLE_PAYMENTS.filter(p => p.studentId === currentUser.id && p.status === "pending").reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Paid</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                      LKR {SAMPLE_PAYMENTS.filter(p => p.studentId === currentUser.id && p.status === "paid").reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">
                      {SAMPLE_PAYMENTS.filter(p => p.studentId === currentUser.id && p.status === "pending").length}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="all">
                    <TabsList>
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="paid">Paid</TabsTrigger>
                      <TabsTrigger value="pending">Pending</TabsTrigger>
                    </TabsList>
                    <TabsContent value="all" className="space-y-3 mt-4">
                      {SAMPLE_PAYMENTS.filter(p => p.studentId === currentUser.id).map(payment => (
                        <div key={payment.id} className="p-4 bg-secondary rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold">{payment.category}</p>
                              <p className="text-sm text-muted-foreground">{payment.semester}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg">LKR {payment.amount.toLocaleString()}</p>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                payment.status === "paid" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                              }`}>
                                {payment.status}
                              </span>
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {payment.status === "paid" ? (
                              <>
                                <p>Paid on: {payment.paymentDate}</p>
                                <p>Method: {payment.method}</p>
                                <p>Transaction ID: {payment.transactionId}</p>
                              </>
                            ) : (
                              <p>Due Date: {payment.dueDate}</p>
                            )}
                          </div>
                          {payment.status === "pending" && (
                            <Button className="w-full mt-3">Pay Now</Button>
                          )}
                        </div>
                      ))}
                    </TabsContent>
                    <TabsContent value="paid" className="space-y-3 mt-4">
                      {SAMPLE_PAYMENTS.filter(p => p.studentId === currentUser.id && p.status === "paid").map(payment => (
                        <div key={payment.id} className="p-4 bg-secondary rounded-lg">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold">{payment.category}</p>
                              <p className="text-sm text-muted-foreground">{payment.semester}</p>
                              <p className="text-sm text-muted-foreground mt-1">Paid on: {payment.paymentDate}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg">LKR {payment.amount.toLocaleString()}</p>
                              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                                Paid
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </TabsContent>
                    <TabsContent value="pending" className="space-y-3 mt-4">
                      {SAMPLE_PAYMENTS.filter(p => p.studentId === currentUser.id && p.status === "pending").map(payment => (
                        <div key={payment.id} className="p-4 bg-secondary rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold">{payment.category}</p>
                              <p className="text-sm text-muted-foreground">{payment.semester}</p>
                              <p className="text-sm text-destructive mt-1">Due: {payment.dueDate}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg">LKR {payment.amount.toLocaleString()}</p>
                            </div>
                          </div>
                          <Button className="w-full mt-2">Pay Now</Button>
                        </div>
                      ))}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fee Structure</CardTitle>
                  <CardDescription>Current semester fee breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {SAMPLE_FEE_STRUCTURE.map(fee => (
                      <div key={fee.id} className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                        <div>
                          <p className="font-semibold">{fee.category}</p>
                          <p className="text-sm text-muted-foreground">{fee.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">{fee.frequency}</p>
                        </div>
                        <p className="font-bold text-lg">LKR {fee.amount.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "grades" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">My Grades</h3>
              {SAMPLE_GRADES.map(grade => (
                <Card key={grade.id}>
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                      <span>Course Grades</span>
                      <span className="text-3xl text-primary">{grade.currentGrade}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="assignments">
                      <TabsList>
                        <TabsTrigger value="assignments">Assignments</TabsTrigger>
                        <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
                        <TabsTrigger value="participation">Participation</TabsTrigger>
                      </TabsList>
                      <TabsContent value="assignments" className="space-y-3 mt-4">
                        {grade.assignments.map(a => (
                          <div key={a.id} className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                            <span>{a.name}</span>
                            <span className="font-semibold">
                              {a.score !== null ? `${a.score}/${a.outOf}` : "Not graded"}
                            </span>
                          </div>
                        ))}
                      </TabsContent>
                      <TabsContent value="quizzes" className="space-y-3 mt-4">
                        {grade.quizzes.map(q => (
                          <div key={q.id} className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                            <span>{q.name}</span>
                            <span className="font-semibold">
                              {q.score !== null ? `${q.score}/${q.outOf}` : "Not graded"}
                            </span>
                          </div>
                        ))}
                      </TabsContent>
                      <TabsContent value="participation" className="mt-4">
                        <div className="p-4 bg-secondary rounded-lg">
                          <p className="font-semibold">{grade.participation} points</p>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
