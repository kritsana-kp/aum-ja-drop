import { create } from 'zustand'

export interface Course {
  id: string
  courseCode: string
  thaiName: string
  englishName: string
  credits: number
  instructor: string
  grade: string
  createdAt: Date
}

export interface StudentInfo {
  title: string
  firstName: string
  lastName: string
  studentId: string
}

interface CourseStore {
  registeredCourses: Course[]
  droppedCourses: Course[]
  studentInfo: StudentInfo
  setStudentInfo: (info: StudentInfo) => void
  addCourse: (course: Omit<Course, 'id' | 'createdAt'>) => void
  dropCourse: (courseId: string) => void
  deleteCourse: (courseId: string) => void
  deleteDroppedCourse: (courseId: string) => void
  calculateGPA: () => number
  getTotalCredits: () => number
}

const gradePoints: { [key: string]: number } = {
  'A': 4.0,
  'B+': 3.5,
  'B': 3.0,
  'C+': 2.5,
  'C': 2.0,
  'D+': 1.5,
  'D': 1.0,
  'F': 0.0,
  'W': 0.0, // Withdrawn courses don't count toward GPA
  'I': 0.0, // Incomplete
  'P': 0.0, // Pass (no grade points)
}

export const useCourseStore = create<CourseStore>((set, get) => ({
  registeredCourses: [],
  droppedCourses: [],
  studentInfo: {
    title: '',
    firstName: '',
    lastName: '',
    studentId: ''
  },
  
  setStudentInfo: (info) =>
    set(() => ({
      studentInfo: info
    })),
  
  addCourse: (courseData) =>
    set((state) => ({
      registeredCourses: [
        ...state.registeredCourses,
        {
          ...courseData,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          createdAt: new Date(),
        },
      ],
    })),
  
  dropCourse: (courseId) =>
    set((state) => {
      const courseToMove = state.registeredCourses.find(course => course.id === courseId)
      if (!courseToMove) return state
      
      const updatedCourse = { ...courseToMove, grade: 'W' } // Mark as withdrawn
      
      return {
        registeredCourses: state.registeredCourses.filter(course => course.id !== courseId),
        droppedCourses: [...state.droppedCourses, updatedCourse],
      }
    }),
  
  deleteCourse: (courseId) =>
    set((state) => ({
      registeredCourses: state.registeredCourses.filter(course => course.id !== courseId),
    })),
  
  deleteDroppedCourse: (courseId) =>
    set((state) => ({
      droppedCourses: state.droppedCourses.filter(course => course.id !== courseId),
    })),
  
  calculateGPA: () => {
    const courses = get().registeredCourses
    let totalGradePoints = 0
    let totalCredits = 0
    
    courses.forEach(course => {
      const gradePoint = gradePoints[course.grade] || 0
      if (course.grade !== 'W' && course.grade !== 'I' && course.grade !== 'P') {
        totalGradePoints += gradePoint * course.credits
        totalCredits += course.credits
      }
    })
    
    return totalCredits > 0 ? totalGradePoints / totalCredits : 0
  },
  
  getTotalCredits: () => {
    const courses = get().registeredCourses
    return courses.reduce((total, course) => {
      if (course.grade !== 'W') {
        return total + course.credits
      }
      return total
    }, 0)
  },
}))