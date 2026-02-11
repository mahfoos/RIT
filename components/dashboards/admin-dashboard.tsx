"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, Users, BookOpen, TrendingUp, LogOut, Menu, X, Plus, Trash2, Home, DollarSign, ArrowLeft } from "lucide-react"
import { SAMPLE_COURSES, SAMPLE_STUDENTS, SAMPLE_USERS, SAMPLE_HOSTELS, SAMPLE_HOSTEL_REQUESTS, SAMPLE_PAYMENTS, SAMPLE_FINANCIAL_REPORTS, SAMPLE_FEE_STRUCTURE } from "@/lib/sample-data"

interface AdminDashboardProps {
  currentUser: any
  onLogout: () => void
}

export default function AdminDashboard({ currentUser, onLogout }: AdminDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedStudent, setSelectedStudent] = useState<any>(null)
  const [showAddStudentForm, setShowAddStudentForm] = useState(false)
  const [newStudentData, setNewStudentData] = useState({
    name: "",
    email: "",
    nic: "",
    phoneNumber: "",
    address: "",
    city: "",
    district: "",
    guardianName: "",
    guardianPhone: "",
    guardianRelation: "",
    program: "",
    intake: "",
  })

  const totalUsers = 150
  const activeUsers = 128
  const totalCourses = SAMPLE_COURSES.length
  const totalStudents = SAMPLE_COURSES.reduce((sum, c) => sum + c.enrollmentCount, 0)

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-0"} bg-sidebar-background text-sidebar-foreground transition-all duration-300 border-r border-sidebar-border flex flex-col fixed md:relative md:w-64 h-screen z-40`}>
        <div className="p-6 border-b border-sidebar-border flex justify-between items-center">
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-sidebar-primary truncate">RIT Kinniya</h1>
            <p className="text-xs text-sidebar-foreground/70 truncate">Admin Panel</p>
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
              <BarChart3 className="w-5 h-5" />
              <span>Overview</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "users" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5" />
              <span>Students</span>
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
              <span>Courses</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("reports")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "reports" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5" />
              <span>Reports</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("hostels")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "hostels" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <Home className="w-5 h-5" />
              <span>Hostel Management</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("finance")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeTab === "finance" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <DollarSign className="w-5 h-5" />
              <span>Finance</span>
            </div>
          </button>
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-4">
          <div className="flex items-center gap-3">
            <img src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} className="w-10 h-10 rounded-full" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{currentUser.name}</p>
              <p className="text-xs text-sidebar-foreground/70 truncate">Admin</p>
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
            <h2 className="text-2xl font-bold text-foreground">Admin Dashboard</h2>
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
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{totalUsers}</p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-2">↑ 12% from last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Active Users</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{activeUsers}</p>
                    <p className="text-xs text-muted-foreground mt-2">{Math.round((activeUsers/totalUsers)*100)}% active</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{totalCourses}</p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-2">↑ 2 new this month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Enrollments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{totalStudents}</p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-2">↑ 8% from last month</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>User Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-semibold">Students</span>
                          <span className="text-sm text-muted-foreground">120 users</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "80%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-semibold">Lecturers</span>
                          <span className="text-sm text-muted-foreground">20 users</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div className="bg-accent h-2 rounded-full" style={{ width: "13%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-semibold">Admins</span>
                          <span className="text-sm text-muted-foreground">10 users</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "7%" }} />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>System Health</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold">Server Status</span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Operational</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold">Database</span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Healthy</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold">Storage</span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100">81% Used</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold">Backup</span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Recent</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div>
              {showAddStudentForm ? (
                <div>
                  <Button variant="outline" onClick={() => setShowAddStudentForm(false)} className="mb-4">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Students
                  </Button>

                  <Card>
                    <CardHeader>
                      <CardTitle>Add New Student</CardTitle>
                      <CardDescription>Register a new student in the system</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form className="space-y-6">
                        {/* Personal Information */}
                        <div>
                          <h4 className="font-semibold mb-4 text-lg">Personal Information</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                              <Label htmlFor="name">Full Name *</Label>
                              <Input
                                id="name"
                                placeholder="Enter student's full name"
                                value={newStudentData.name}
                                onChange={(e) => setNewStudentData({...newStudentData, name: e.target.value})}
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="nic">NIC Number *</Label>
                              <Input
                                id="nic"
                                placeholder="e.g., 200012345678 or 991234567V"
                                value={newStudentData.nic}
                                onChange={(e) => setNewStudentData({...newStudentData, nic: e.target.value})}
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="phoneNumber">Mobile Number *</Label>
                              <Input
                                id="phoneNumber"
                                placeholder="e.g., 077 123 4567"
                                value={newStudentData.phoneNumber}
                                onChange={(e) => setNewStudentData({...newStudentData, phoneNumber: e.target.value})}
                                required
                              />
                            </div>
                            <div className="md:col-span-2">
                              <Label htmlFor="email">Email Address *</Label>
                              <Input
                                id="email"
                                type="email"
                                placeholder="student@example.com"
                                value={newStudentData.email}
                                onChange={(e) => setNewStudentData({...newStudentData, email: e.target.value})}
                                required
                              />
                            </div>
                          </div>
                        </div>

                        {/* Address Information */}
                        <div>
                          <h4 className="font-semibold mb-4 text-lg">Address</h4>
                          <div className="grid grid-cols-1 gap-4">
                            <div>
                              <Label htmlFor="address">Permanent Address *</Label>
                              <Textarea
                                id="address"
                                placeholder="Enter permanent address"
                                value={newStudentData.address}
                                onChange={(e) => setNewStudentData({...newStudentData, address: e.target.value})}
                                required
                              />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="city">City *</Label>
                                <Input
                                  id="city"
                                  placeholder="e.g., Colombo, Kandy, Jaffna"
                                  value={newStudentData.city}
                                  onChange={(e) => setNewStudentData({...newStudentData, city: e.target.value})}
                                  required
                                />
                              </div>
                              <div>
                                <Label htmlFor="district">District *</Label>
                                <Select value={newStudentData.district} onValueChange={(value) => setNewStudentData({...newStudentData, district: value})}>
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

                        {/* Guardian Information */}
                        <div>
                          <h4 className="font-semibold mb-4 text-lg">Guardian / Emergency Contact</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="guardianName">Guardian Name *</Label>
                              <Input
                                id="guardianName"
                                placeholder="Full name of parent/guardian"
                                value={newStudentData.guardianName}
                                onChange={(e) => setNewStudentData({...newStudentData, guardianName: e.target.value})}
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="guardianPhone">Guardian Phone *</Label>
                              <Input
                                id="guardianPhone"
                                placeholder="e.g., 077 123 4567"
                                value={newStudentData.guardianPhone}
                                onChange={(e) => setNewStudentData({...newStudentData, guardianPhone: e.target.value})}
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="guardianRelation">Relationship *</Label>
                              <Select value={newStudentData.guardianRelation} onValueChange={(value) => setNewStudentData({...newStudentData, guardianRelation: value})}>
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

                        {/* Academic Information */}
                        <div>
                          <h4 className="font-semibold mb-4 text-lg">Academic Information</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="program">Program *</Label>
                              <Select value={newStudentData.program} onValueChange={(value) => setNewStudentData({...newStudentData, program: value})}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select Program" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="IT">Information Technology</SelectItem>
                                  <SelectItem value="CS">Computer Science</SelectItem>
                                  <SelectItem value="SE">Software Engineering</SelectItem>
                                  <SelectItem value="DS">Data Science</SelectItem>
                                  <SelectItem value="CN">Computer Networks</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="intake">Intake *</Label>
                              <Select value={newStudentData.intake} onValueChange={(value) => setNewStudentData({...newStudentData, intake: value})}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select Intake" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="2024-01">January 2024</SelectItem>
                                  <SelectItem value="2024-02">February 2024</SelectItem>
                                  <SelectItem value="2024-03">March 2024</SelectItem>
                                  <SelectItem value="2024-04">April 2024</SelectItem>
                                  <SelectItem value="2024-05">May 2024</SelectItem>
                                  <SelectItem value="2024-06">June 2024</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex gap-4">
                          <Button type="button" variant="outline" onClick={() => setShowAddStudentForm(false)} className="flex-1">
                            Cancel
                          </Button>
                          <Button type="submit" className="flex-1">
                            Add Student
                          </Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              ) : !selectedStudent ? (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold">Student Management</h3>
                    <Button className="gap-2" onClick={() => setShowAddStudentForm(true)}>
                      <Plus className="w-4 h-4" />
                      Add Student
                    </Button>
                  </div>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="border-b">
                            <tr>
                              <th className="text-left p-3 font-semibold">Student ID</th>
                              <th className="text-left p-3 font-semibold">Name</th>
                              <th className="text-left p-3 font-semibold">Email</th>
                              <th className="text-left p-3 font-semibold">Courses</th>
                              <th className="text-left p-3 font-semibold">Hostel</th>
                              <th className="text-left p-3 font-semibold">Fees</th>
                              <th className="text-left p-3 font-semibold">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SAMPLE_STUDENTS.map((student: any) => {
                              const hostelRequest = SAMPLE_HOSTEL_REQUESTS.find(r => r.studentId === student.id)
                              const studentPayments = SAMPLE_PAYMENTS.filter(p => p.studentId === student.id)
                              const pendingPayments = studentPayments.filter(p => p.status === "pending")

                              return (
                                <tr key={student.id} className="border-b hover:bg-secondary">
                                  <td className="p-3 font-mono text-xs">{student.id}</td>
                                  <td className="p-3 font-semibold">{student.name}</td>
                                  <td className="p-3 text-muted-foreground text-xs">{student.email}</td>
                                  <td className="p-3">{student.courses} courses</td>
                                  <td className="p-3">
                                    {hostelRequest ? (
                                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                        hostelRequest.status === "approved" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" :
                                        hostelRequest.status === "pending" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100" :
                                        "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                                      }`}>
                                        {hostelRequest.status}
                                      </span>
                                    ) : (
                                      <span className="text-muted-foreground text-xs">No request</span>
                                    )}
                                  </td>
                                  <td className="p-3">
                                    {pendingPayments.length > 0 ? (
                                      <span className="text-destructive font-semibold text-xs">{pendingPayments.length} pending</span>
                                    ) : (
                                      <span className="text-green-600 dark:text-green-400 font-semibold text-xs">All paid</span>
                                    )}
                                  </td>
                                  <td className="p-3">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => setSelectedStudent(student)}
                                    >
                                      View Details
                                    </Button>
                                  </td>
                                </tr>
                              )
                            })}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <div>
                  <Button variant="outline" onClick={() => setSelectedStudent(null)} className="mb-4">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Students
                  </Button>

                  <div className="space-y-6">
                    {/* Student Profile Header */}
                    <Card>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-2xl">{selectedStudent.name}</CardTitle>
                            <CardDescription className="mt-2">
                              <div className="space-y-1">
                                <p>Student ID: <span className="font-mono">{selectedStudent.id}</span></p>
                                <p>Email: {selectedStudent.email}</p>
                                <p>Enrolled: {selectedStudent.enrolledDate}</p>
                              </div>
                            </CardDescription>
                          </div>
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                            {selectedStudent.status}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 bg-secondary rounded-lg">
                            <p className="text-sm text-muted-foreground">Courses Enrolled</p>
                            <p className="text-2xl font-bold">{selectedStudent.courses}</p>
                          </div>
                          <div className="p-4 bg-secondary rounded-lg">
                            <p className="text-sm text-muted-foreground">Average Grade</p>
                            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{selectedStudent.averageGrade}</p>
                          </div>
                          <div className="p-4 bg-secondary rounded-lg">
                            <p className="text-sm text-muted-foreground">Status</p>
                            <p className="text-2xl font-bold capitalize">{selectedStudent.status}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Hostel Information */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Hostel Information</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {SAMPLE_HOSTEL_REQUESTS.filter(r => r.studentId === selectedStudent.id).map(request => (
                          <div key={request.id} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-muted-foreground">Hostel Name</p>
                                <p className="font-semibold">{request.hostelName}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Room Type</p>
                                <p className="font-semibold">{request.roomType}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Request Date</p>
                                <p className="font-semibold">{request.requestDate}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Status</p>
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  request.status === "approved" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" :
                                  request.status === "pending" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100" :
                                  "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                                }`}>
                                  {request.status}
                                </span>
                              </div>
                              {request.roomAssigned && (
                                <div>
                                  <p className="text-sm text-muted-foreground">Room Assigned</p>
                                  <p className="font-semibold text-green-600 dark:text-green-400">{request.roomAssigned}</p>
                                </div>
                              )}
                              {request.reason && (
                                <div className="md:col-span-2">
                                  <p className="text-sm text-muted-foreground">Reason</p>
                                  <p className="text-destructive">{request.reason}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                        {SAMPLE_HOSTEL_REQUESTS.filter(r => r.studentId === selectedStudent.id).length === 0 && (
                          <p className="text-muted-foreground text-center py-4">No hostel requests</p>
                        )}
                      </CardContent>
                    </Card>

                    {/* Fee & Payment Information */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Fee & Payment Details</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {SAMPLE_PAYMENTS.filter(p => p.studentId === selectedStudent.id).map(payment => (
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
                                  <div className="grid grid-cols-2 gap-2 mt-2">
                                    <div>
                                      <p>Payment Date: {payment.paymentDate}</p>
                                      <p>Method: {payment.method}</p>
                                    </div>
                                    <div>
                                      <p>Transaction ID: {payment.transactionId}</p>
                                    </div>
                                  </div>
                                ) : (
                                  <p className="mt-2 text-destructive">Due Date: {payment.dueDate}</p>
                                )}
                              </div>
                            </div>
                          ))}
                          {SAMPLE_PAYMENTS.filter(p => p.studentId === selectedStudent.id).length === 0 && (
                            <p className="text-muted-foreground text-center py-4">No payment records</p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "courses" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Course Management</h3>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Create Course
                </Button>
              </div>

              <div className="space-y-4">
                {SAMPLE_COURSES.map(course => (
                  <Card key={course.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{course.title}</CardTitle>
                          <CardDescription>Instructor: {course.instructor}</CardDescription>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          course.status === "active" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100"
                        }`}>
                          {course.status}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Students</p>
                          <p className="font-semibold">{course.enrollmentCount}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Progress</p>
                          <p className="font-semibold">{course.progress}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Start</p>
                          <p className="font-semibold text-sm">{course.startDate}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">End</p>
                          <p className="font-semibold text-sm">{course.endDate}</p>
                        </div>
                        <div className="flex gap-2 col-span-2 md:col-span-1">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                            Delete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "hostels" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Hostel Management</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {SAMPLE_HOSTELS.map(hostel => (
                  <Card key={hostel.id}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>{hostel.name}</span>
                        <span className="text-sm font-normal px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">
                          {hostel.type}
                        </span>
                      </CardTitle>
                      <CardDescription>{hostel.facilities.join(", ")}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Occupancy</span>
                          <span className="font-semibold">{hostel.currentOccupancy}/{hostel.capacity}</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: `${(hostel.currentOccupancy/hostel.capacity)*100}%` }} />
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Rooms</span>
                          <span className="font-semibold">{hostel.occupiedRooms}/{hostel.totalRooms}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Fee per semester</span>
                          <span className="font-semibold">LKR {hostel.fees.toLocaleString()}</span>
                        </div>
                        <Button variant="outline" className="w-full mt-2">View Details</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Hostel Requests</CardTitle>
                  <CardDescription>Pending and recent hostel accommodation requests</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="pending">
                    <TabsList>
                      <TabsTrigger value="pending">Pending</TabsTrigger>
                      <TabsTrigger value="approved">Approved</TabsTrigger>
                      <TabsTrigger value="rejected">Rejected</TabsTrigger>
                    </TabsList>
                    <TabsContent value="pending" className="mt-4">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="border-b">
                            <tr>
                              <th className="text-left p-3 font-semibold">Student</th>
                              <th className="text-left p-3 font-semibold">Hostel</th>
                              <th className="text-left p-3 font-semibold">Room Type</th>
                              <th className="text-left p-3 font-semibold">Request Date</th>
                              <th className="text-left p-3 font-semibold">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SAMPLE_HOSTEL_REQUESTS.filter(r => r.status === "pending").map(request => (
                              <tr key={request.id} className="border-b hover:bg-secondary">
                                <td className="p-3 font-semibold">{request.studentName}</td>
                                <td className="p-3">{request.hostelName}</td>
                                <td className="p-3">{request.roomType}</td>
                                <td className="p-3">{request.requestDate}</td>
                                <td className="p-3 space-x-2">
                                  <Button size="sm" variant="default">Approve</Button>
                                  <Button size="sm" variant="outline">Reject</Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </TabsContent>
                    <TabsContent value="approved" className="mt-4">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="border-b">
                            <tr>
                              <th className="text-left p-3 font-semibold">Student</th>
                              <th className="text-left p-3 font-semibold">Hostel</th>
                              <th className="text-left p-3 font-semibold">Room</th>
                              <th className="text-left p-3 font-semibold">Approved Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SAMPLE_HOSTEL_REQUESTS.filter(r => r.status === "approved").map(request => (
                              <tr key={request.id} className="border-b hover:bg-secondary">
                                <td className="p-3 font-semibold">{request.studentName}</td>
                                <td className="p-3">{request.hostelName}</td>
                                <td className="p-3">{request.roomAssigned}</td>
                                <td className="p-3">{request.approvedDate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </TabsContent>
                    <TabsContent value="rejected" className="mt-4">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="border-b">
                            <tr>
                              <th className="text-left p-3 font-semibold">Student</th>
                              <th className="text-left p-3 font-semibold">Hostel</th>
                              <th className="text-left p-3 font-semibold">Reason</th>
                              <th className="text-left p-3 font-semibold">Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SAMPLE_HOSTEL_REQUESTS.filter(r => r.status === "rejected").map(request => (
                              <tr key={request.id} className="border-b hover:bg-secondary">
                                <td className="p-3 font-semibold">{request.studentName}</td>
                                <td className="p-3">{request.hostelName}</td>
                                <td className="p-3">{request.reason}</td>
                                <td className="p-3">{request.approvedDate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "finance" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Financial Management</h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">LKR {SAMPLE_FINANCIAL_REPORTS[SAMPLE_FINANCIAL_REPORTS.length-1].totalRevenue.toLocaleString()}</p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-2">This month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">LKR {SAMPLE_FINANCIAL_REPORTS[SAMPLE_FINANCIAL_REPORTS.length-1].expenses.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground mt-2">This month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Net Income</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">LKR {SAMPLE_FINANCIAL_REPORTS[SAMPLE_FINANCIAL_REPORTS.length-1].netIncome.toLocaleString()}</p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-2">+12% from last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{SAMPLE_PAYMENTS.filter(p => p.status === "pending").length}</p>
                    <p className="text-xs text-muted-foreground mt-2">Awaiting payment</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {SAMPLE_FINANCIAL_REPORTS.map(report => (
                        <div key={report.id}>
                          <h4 className="font-semibold mb-3">{report.month}</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Tuition Fees</span>
                              <span className="font-semibold">LKR {report.tuitionFees.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Hostel Fees</span>
                              <span className="font-semibold">LKR {report.hostelFees.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Other Fees</span>
                              <span className="font-semibold">LKR {report.otherFees.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm pt-2 border-t">
                              <span className="font-semibold">Total</span>
                              <span className="font-bold text-primary">LKR {report.totalRevenue.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Expense Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {SAMPLE_FINANCIAL_REPORTS.map(report => (
                        <div key={report.id}>
                          <h4 className="font-semibold mb-3">{report.month}</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Salaries</span>
                              <span className="font-semibold">LKR {report.salaries.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Maintenance</span>
                              <span className="font-semibold">LKR {report.maintenance.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Utilities</span>
                              <span className="font-semibold">LKR {report.utilities.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Other</span>
                              <span className="font-semibold">LKR {report.other.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm pt-2 border-t">
                              <span className="font-semibold">Total</span>
                              <span className="font-bold text-destructive">LKR {report.expenses.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Fee Structure</CardTitle>
                  <CardDescription>Current fee categories and amounts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b">
                        <tr>
                          <th className="text-left p-3 font-semibold">Category</th>
                          <th className="text-left p-3 font-semibold">Amount</th>
                          <th className="text-left p-3 font-semibold">Frequency</th>
                          <th className="text-left p-3 font-semibold">Description</th>
                          <th className="text-left p-3 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SAMPLE_FEE_STRUCTURE.map(fee => (
                          <tr key={fee.id} className="border-b hover:bg-secondary">
                            <td className="p-3 font-semibold">{fee.category}</td>
                            <td className="p-3">LKR {fee.amount.toLocaleString()}</td>
                            <td className="p-3">{fee.frequency}</td>
                            <td className="p-3 text-muted-foreground">{fee.description}</td>
                            <td className="p-3">
                              <Button size="sm" variant="outline">Edit</Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Payments</CardTitle>
                  <CardDescription>Latest student fee payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="all">
                    <TabsList>
                      <TabsTrigger value="all">All Payments</TabsTrigger>
                      <TabsTrigger value="paid">Paid</TabsTrigger>
                      <TabsTrigger value="pending">Pending</TabsTrigger>
                    </TabsList>
                    <TabsContent value="all" className="mt-4">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="border-b">
                            <tr>
                              <th className="text-left p-3 font-semibold">Student</th>
                              <th className="text-left p-3 font-semibold">Category</th>
                              <th className="text-left p-3 font-semibold">Amount</th>
                              <th className="text-left p-3 font-semibold">Status</th>
                              <th className="text-left p-3 font-semibold">Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SAMPLE_PAYMENTS.map(payment => (
                              <tr key={payment.id} className="border-b hover:bg-secondary">
                                <td className="p-3 font-semibold">{payment.studentName}</td>
                                <td className="p-3">{payment.category}</td>
                                <td className="p-3">LKR {payment.amount.toLocaleString()}</td>
                                <td className="p-3">
                                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    payment.status === "paid" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                                  }`}>
                                    {payment.status}
                                  </span>
                                </td>
                                <td className="p-3">{payment.paymentDate || payment.dueDate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </TabsContent>
                    <TabsContent value="paid" className="mt-4">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="border-b">
                            <tr>
                              <th className="text-left p-3 font-semibold">Student</th>
                              <th className="text-left p-3 font-semibold">Category</th>
                              <th className="text-left p-3 font-semibold">Amount</th>
                              <th className="text-left p-3 font-semibold">Method</th>
                              <th className="text-left p-3 font-semibold">Transaction ID</th>
                              <th className="text-left p-3 font-semibold">Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SAMPLE_PAYMENTS.filter(p => p.status === "paid").map(payment => (
                              <tr key={payment.id} className="border-b hover:bg-secondary">
                                <td className="p-3 font-semibold">{payment.studentName}</td>
                                <td className="p-3">{payment.category}</td>
                                <td className="p-3">LKR {payment.amount.toLocaleString()}</td>
                                <td className="p-3">{payment.method}</td>
                                <td className="p-3 text-muted-foreground">{payment.transactionId}</td>
                                <td className="p-3">{payment.paymentDate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </TabsContent>
                    <TabsContent value="pending" className="mt-4">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="border-b">
                            <tr>
                              <th className="text-left p-3 font-semibold">Student</th>
                              <th className="text-left p-3 font-semibold">Category</th>
                              <th className="text-left p-3 font-semibold">Amount</th>
                              <th className="text-left p-3 font-semibold">Due Date</th>
                              <th className="text-left p-3 font-semibold">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SAMPLE_PAYMENTS.filter(p => p.status === "pending").map(payment => (
                              <tr key={payment.id} className="border-b hover:bg-secondary">
                                <td className="p-3 font-semibold">{payment.studentName}</td>
                                <td className="p-3">{payment.category}</td>
                                <td className="p-3">LKR {payment.amount.toLocaleString()}</td>
                                <td className="p-3">{payment.dueDate}</td>
                                <td className="p-3">
                                  <Button size="sm" variant="outline">Send Reminder</Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "reports" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Reports & Analytics</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Enrollment Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month, i) => (
                        <div key={month}>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">{month}</span>
                            <span className="text-sm font-semibold">{80 + i * 5} enrollments</span>
                          </div>
                          <div className="w-full bg-secondary rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: `${(80 + i * 5) / 120 * 100}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Completion Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {SAMPLE_COURSES.map(course => (
                        <div key={course.id}>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-semibold">{course.title}</span>
                            <span className="text-sm">{course.progress}%</span>
                          </div>
                          <div className="w-full bg-secondary rounded-full h-2">
                            <div className="bg-accent h-2 rounded-full" style={{ width: `${course.progress}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>System Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">API Response Time</span>
                        <span className="font-semibold">45ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Page Load Time</span>
                        <span className="font-semibold">1.2s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Uptime</span>
                        <span className="font-semibold">99.9%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Error Rate</span>
                        <span className="font-semibold text-red-600 dark:text-red-400">0.01%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Top Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {SAMPLE_COURSES.slice(0, 4).map((course, i) => (
                        <div key={course.id} className="flex justify-between">
                          <div>
                            <p className="text-sm font-semibold">{i + 1}. {course.title}</p>
                            <p className="text-xs text-muted-foreground">{course.enrollmentCount} students</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
