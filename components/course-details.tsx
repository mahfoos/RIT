"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookMarked, FileText, BarChart3, Users, Clock, Star, Download, Play } from "lucide-react"
import { SAMPLE_LESSONS, SAMPLE_ASSIGNMENTS, SAMPLE_QUIZZES, SAMPLE_DISCUSSIONS } from "@/lib/sample-data"
import Image from "next/image"

interface CourseDetailsProps {
  course: any
  onBack: () => void
}

export default function CourseDetails({ course, onBack }: CourseDetailsProps) {
  const lessons = SAMPLE_LESSONS.filter(l => l.courseId === course.id)
  const assignments = SAMPLE_ASSIGNMENTS.filter(a => a.courseId === course.id)
  const quizzes = SAMPLE_QUIZZES.filter(q => q.courseId === course.id)
  const discussions = SAMPLE_DISCUSSIONS.filter(d => d.courseId === course.id)

  const completedLessons = lessons.filter(l => l.completed).length

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <div>
        <Button variant="outline" onClick={onBack}>
          ← Back to Courses
        </Button>
      </div>

      {/* Course Header */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg overflow-hidden">
        <div className="relative h-64 md:h-80">
          <Image
            src={course.thumbnail || "/placeholder.svg"}
            alt={course.title}
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
            <h1 className="text-4xl font-bold text-white mb-2">{course.title}</h1>
            <p className="text-lg text-white/90">Taught by {course.instructor}</p>
          </div>
        </div>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Students</p>
                <p className="text-2xl font-bold">{course.enrollmentCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <BookMarked className="w-8 h-8 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Lessons</p>
                <p className="text-2xl font-bold">{lessons.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Duration</p>
                <p className="text-2xl font-bold">12 weeks</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Star className="w-8 h-8 text-yellow-500" />
              <div>
                <p className="text-xs text-muted-foreground">Rating</p>
                <p className="text-2xl font-bold">4.8/5</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Course Info & Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="lessons" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="lessons">Lessons</TabsTrigger>
              <TabsTrigger value="assignments">Assignments</TabsTrigger>
              <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
              <TabsTrigger value="discussions">Discussions</TabsTrigger>
            </TabsList>

            {/* Lessons Tab */}
            <TabsContent value="lessons" className="space-y-4 mt-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-2">Course Content</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {completedLessons}/{lessons.length} lessons completed
                </p>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div className="bg-primary h-3 rounded-full" style={{ width: `${(completedLessons/lessons.length)*100}%` }} />
                </div>
              </div>

              <div className="space-y-3">
                {lessons.map((lesson, index) => (
                  <Card key={lesson.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary text-sm font-semibold">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-base flex items-center gap-2">
                              {lesson.type === "video" ? <Play className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                              {lesson.title}
                            </CardTitle>
                            <CardDescription>{lesson.content}</CardDescription>
                          </div>
                        </div>
                        {lesson.completed && (
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 rounded-full font-semibold">
                            ✓ Done
                          </span>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                        <Button size="sm" variant={lesson.completed ? "outline" : "default"}>
                          {lesson.completed ? "Review" : "Watch Lesson"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Assignments Tab */}
            <TabsContent value="assignments" className="space-y-4 mt-6">
              <div className="space-y-3">
                {assignments.map(assignment => (
                  <Card key={assignment.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            {assignment.title}
                          </CardTitle>
                          <CardDescription>{assignment.description}</CardDescription>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          assignment.status === "submitted" ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100" : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                        }`}>
                          {assignment.status}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Points</p>
                          <p className="font-semibold">{assignment.points}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Due Date</p>
                          <p className="font-semibold">{assignment.dueDate}</p>
                        </div>
                        {assignment.score !== null && (
                          <div>
                            <p className="text-xs text-muted-foreground">Score</p>
                            <p className="font-semibold text-green-600 dark:text-green-400">{assignment.score}/{assignment.points}</p>
                          </div>
                        )}
                      </div>
                      {assignment.feedback && (
                        <div className="mb-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded text-sm italic">
                          {assignment.feedback}
                        </div>
                      )}
                      <Button variant="outline" size="sm">
                        {assignment.status === "submitted" ? "View Submission" : "Submit Assignment"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Quizzes Tab */}
            <TabsContent value="quizzes" className="space-y-4 mt-6">
              <div className="space-y-3">
                {quizzes.map(quiz => (
                  <Card key={quiz.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base flex items-center gap-2">
                            <BarChart3 className="w-4 h-4" />
                            {quiz.title}
                          </CardTitle>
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
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Questions</p>
                          <p className="font-semibold">{quiz.questions}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Time Limit</p>
                          <p className="font-semibold">{quiz.timeLimit} min</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Passing</p>
                          <p className="font-semibold">{quiz.passingScore}%</p>
                        </div>
                        {quiz.score !== null && (
                          <div>
                            <p className="text-xs text-muted-foreground">Score</p>
                            <p className="font-semibold text-green-600 dark:text-green-400">{quiz.score}%</p>
                          </div>
                        )}
                      </div>
                      <Button className="w-full">
                        {quiz.status === "completed" ? "Retake Quiz" : "Start Quiz"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Discussions Tab */}
            <TabsContent value="discussions" className="space-y-4 mt-6">
              <Button className="w-full mb-4">Create New Discussion</Button>
              <div className="space-y-3">
                {discussions.map(discussion => (
                  <Card key={discussion.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base">{discussion.title}</CardTitle>
                          <CardDescription>Started by {discussion.author}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center mb-3">
                        <div className="text-sm text-muted-foreground space-x-4">
                          <span>{discussion.replies} replies</span>
                          <span>{discussion.views} views</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Join Discussion
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Enrollment Card */}
          <Card>
            <CardHeader>
              <CardTitle>Course Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Status</p>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="font-semibold">Enrolled</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Start Date</p>
                <p className="font-semibold">{course.startDate}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">End Date</p>
                <p className="font-semibold">{course.endDate}</p>
              </div>
              <Button className="w-full">Download Certificate</Button>
            </CardContent>
          </Card>

          {/* Progress Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Your Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold">Lessons</span>
                  <span className="text-sm">{completedLessons}/{lessons.length}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${(completedLessons/lessons.length)*100}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold">Assignments</span>
                  <span className="text-sm">{assignments.filter(a => a.status === "submitted").length}/{assignments.length}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: `${(assignments.filter(a => a.status === "submitted").length/assignments.length)*100}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold">Quizzes</span>
                  <span className="text-sm">{quizzes.filter(q => q.status === "completed").length}/{quizzes.length}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${(quizzes.filter(q => q.status === "completed").length/quizzes.length)*100}%` }} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resources Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Course Syllabus
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Study Guide
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Reference Materials
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
