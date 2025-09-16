import React from 'react'
import { useCourseStore } from '../store/courseStore'
import DropButton from './DropButton'

const CourseList: React.FC = () => {
  const { registeredCourses, deleteCourse, calculateGPA, getTotalCredits, studentInfo } = useCourseStore()

  const handleDelete = (courseId: string, courseName: string) => {
    const confirmed = window.confirm(`คุณต้องการลบรายวิชา "${courseName}" หรือไม่?`)
    if (confirmed) {
      deleteCourse(courseId)
    }
  }

  const gpa = calculateGPA()
  const totalCredits = getTotalCredits()

  return (
    <div className="course-list-section">
      <div className="section-header">
        <div className="section-title-group">
          <h2 className="section-title">📋 รายวิชาที่ลงทะเบียน</h2>
          {studentInfo.firstName && (
            <p className="student-name-small">
              {studentInfo.title} {studentInfo.firstName} {studentInfo.lastName}
            </p>
          )}
        </div>
        <div className="gpa-display">
          <div className="gpa-item">
            <span className="gpa-label">หน่วยกิตรวม</span>
            <span className="gpa-value">{totalCredits}</span>
          </div>
          <div className="gpa-item">
            <span className="gpa-label">GPA</span>
            <span className="gpa-value">{gpa.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {registeredCourses.length === 0 ? (
        <div className="empty-state">
          <p>ยังไม่มีรายวิชาที่ลงทะเบียน</p>
          <p>เริ่มต้นโดยการเพิ่มรายวิชาใหม่ด้านบน</p>
        </div>
      ) : (
        <div className="course-grid">
          {registeredCourses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-header">
                <div className="course-code">{course.courseCode}</div>
                <div className="course-grade">{course.grade}</div>
              </div>
              
              <div className="course-names">
                <h3 className="course-name-thai">{course.thaiName}</h3>
                <p className="course-name-english">{course.englishName}</p>
              </div>
              
              <div className="course-details">
                <div className="course-info">
                  <span className="info-label">👨‍🏫 อาจารย์:</span>
                  <span className="info-value">{course.instructor}</span>
                </div>
                <div className="course-info">
                  <span className="info-label">📊 หน่วยกิต:</span>
                  <span className="info-value">{course.credits}</span>
                </div>
              </div>
              
              <div className="course-actions">
                <DropButton course={course} />
                <button
                  onClick={() => handleDelete(course.id, course.thaiName)}
                  className="delete-btn"
                  title="ลบรายวิชา"
                  type="button"
                >
                  🗑️ ลบ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CourseList