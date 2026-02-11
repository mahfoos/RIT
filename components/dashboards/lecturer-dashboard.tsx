"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, FileText, Users, TrendingUp, LogOut, Menu, X, Plus } from "lucide-react"
import { SAMPLE_COURSES, SAMPLE_STUDENTS, SAMPLE_SUBMISSIONS, SAMPLE_ASSIGNMENTS } from "@/lib/sample-data"

interface LecturerDashboardProps {
  currentUser: any
  onLogout: () => void
}

export default function LecturerDashboard({ currentUser, onLogout }: LecturerDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)

  const myCourses = SAMPLE_COURSES.filter(c => c.instructor === currentUser.name)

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
            onClick={() => setActiveTab("overview")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "overview" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5" />
              <span>Overview</span>
            </div>
          </button>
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
          <button
            onClick={() => setActiveTab("submissions")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "submissions" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5" />
              <span>Submissions</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("students")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "students" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5" />
              <span>Students</span>
            </div>
          </button>
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-4">
          <div className="flex items-center gap-3">
            <img src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} className="w-10 h-10 rounded-full" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{currentUser.name}</p>
              <p className="text-xs text-sidebar-foreground/70 truncate">Lecturer</p>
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
            <h2 className="text-2xl font-bold text-foreground">Lecturer Dashboard</h2>
            <div className="w-10" />
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6">
          {activeTab === "overview" && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{myCourses.length}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Students</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{myCourses.reduce((sum, c) => sum + c.enrollmentCount, 0)}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Pending Submissions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{SAMPLE_SUBMISSIONS.filter(s => s.status === "pending").length}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Class Grade</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">A-</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Submissions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {SAMPLE_SUBMISSIONS.slice(0, 3).map(submission => (
                        <div key={submission.id} className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                          <div>
                            <p className="font-semibold text-sm">{submission.studentName}</p>
                            <p className="text-xs text-muted-foreground">Submitted {submission.submittedDate}</p>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            submission.status === "graded" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                          }`}>
                            {submission.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Course Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {myCourses.map(course => (
                        <div key={course.id} className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-sm">{course.title}</p>
                            <p className="text-xs text-muted-foreground">{course.enrollmentCount} students</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-secondary rounded-full h-2">
                              <div className="bg-accent h-2 rounded-full" style={{ width: `${course.progress}%` }} />
                            </div>
                            <span className="text-xs font-semibold">{course.progress}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "courses" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">My Courses</h3>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Create Course
                </Button>
              </div>
              <div className="space-y-4">
                {myCourses.map(course => (
                  <Card key={course.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{course.title}</CardTitle>
                          <CardDescription>{course.description}</CardDescription>
                        </div>
                        <div className="text-right">
                          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            course.status === "active" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100"
                          }`}>
                            {course.status}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Enrolled Students</p>
                          <p className="font-semibold">{course.enrollmentCount}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Course Progress</p>
                          <p className="font-semibold">{course.progress}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Start Date</p>
                          <p className="font-semibold text-sm">{course.startDate}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">End Date</p>
                          <p className="font-semibold text-sm">{course.endDate}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline">View Course</Button>
                        <Button variant="outline">Edit</Button>
                        <Button variant="outline">Analytics</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "submissions" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Assignment Submissions</h3>
              <div className="space-y-4">
                {SAMPLE_ASSIGNMENTS.map(assignment => (
                  <Card key={assignment.id}>
                    <CardHeader>
                      <CardTitle>{assignment.title}</CardTitle>
                      <CardDescription>{assignment.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Tabs defaultValue="pending">
                        <TabsList>
                          <TabsTrigger value="pending">Pending</TabsTrigger>
                          <TabsTrigger value="graded">Graded</TabsTrigger>
                        </TabsList>
                        <TabsContent value="pending" className="space-y-2 mt-4">
                          {SAMPLE_SUBMISSIONS.filter(s => s.status === "pending" && s.assignmentId === assignment.id).map(sub => (
                            <div key={sub.id} className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                              <div>
                                <p className="font-semibold">{sub.studentName}</p>
                                <p className="text-sm text-muted-foreground">Submitted: {sub.submittedDate}</p>
                              </div>
                              <Button size="sm">Grade Submission</Button>
                            </div>
                          ))}
                        </TabsContent>
                        <TabsContent value="graded" className="space-y-2 mt-4">
                          {SAMPLE_SUBMISSIONS.filter(s => s.status === "graded" && s.assignmentId === assignment.id).map(sub => (
                            <div key={sub.id} className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                              <div>
                                <p className="font-semibold">{sub.studentName}</p>
                                <p className="text-sm text-muted-foreground">Score: {sub.score}/100</p>
                              </div>
                              <Button variant="outline" size="sm">
                                Edit Grade
                              </Button>
                            </div>
                          ))}
                        </TabsContent>
                      </Tabs>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "students" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">My Students</h3>
              <Card>
                <CardHeader>
                  <CardTitle>Enrolled Students</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b">
                        <tr>
                          <th className="text-left p-3 font-semibold">Name</th>
                          <th className="text-left p-3 font-semibold">Email</th>
                          <th className="text-left p-3 font-semibold">Enrolled Date</th>
                          <th className="text-left p-3 font-semibold">Courses</th>
                          <th className="text-left p-3 font-semibold">Grade</th>
                          <th className="text-left p-3 font-semibold">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SAMPLE_STUDENTS.map(student => (
                          <tr key={student.id} className="border-b hover:bg-secondary">
                            <td className="p-3 font-semibold">{student.name}</td>
                            <td className="p-3 text-muted-foreground">{student.email}</td>
                            <td className="p-3">{student.enrolledDate}</td>
                            <td className="p-3">{student.courses}</td>
                            <td className="p-3">
                              <span className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 px-3 py-1 rounded-full text-xs font-semibold">
                                {student.averageGrade}
                              </span>
                            </td>
                            <td className="p-3">
                              <Button variant="outline" size="sm">
                                View Profile
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
