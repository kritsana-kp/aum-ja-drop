import React, { useEffect, useState } from 'react'
import CourseForm from './CourseForm'
import CourseList from './CourseList'
import CourseDrop from './CourseDrop'
import StudentInfoForm from './StudentInfoForm'

const CourseSystem: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollProgress = (scrollTop / scrollHeight) * 100
      
      const header = document.querySelector('.system-header') as HTMLElement
      if (header) {
        header.style.setProperty('--scroll-width', `${scrollProgress}%`)
      }

      // Show/hide scroll to top button
      setShowScrollTop(scrollTop > 300)
    }

    window.addEventListener('scroll', updateScrollProgress)
    updateScrollProgress() // Initial call

    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <div className="course-system-container">
      {/* Header with scroll progress */}
      <div className="system-header">
        <h1 className="system-title">🎓 ระบบการถอนรายวิชา</h1>
        <p className="system-subtitle">Course Withdrawal Management System</p>
      </div>

      {/* Main Content */}
      <div className="system-content">
        {/* Left Panel - Student Info, Form and Registered Courses */}
        <div className="left-panel">
          <StudentInfoForm />
          <CourseForm />
          <CourseList />
        </div>

        {/* Right Panel - Dropped Courses */}
        <div className="right-panel">
          <CourseDrop />
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button 
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        title="กลับขึ้นบน"
        type="button"
      >
        ↑
      </button>
    </div>
  )
}

export default CourseSystem