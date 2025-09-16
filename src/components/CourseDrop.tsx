import React from 'react'
import { useCourseStore } from '../store/courseStore'

const CourseDrop: React.FC = () => {
  const { droppedCourses, deleteDroppedCourse } = useCourseStore()

  const handleDelete = (courseId: string, courseName: string) => {
    const confirmed = window.confirm(`คุณต้องการลบรายวิชาที่ถอน "${courseName}" หรือไม่?`)
    if (confirmed) {
      deleteDroppedCourse(courseId)
    }
  }

  return (
    <div className="course-drop-section">
      <h2 className="section-title">📤 รายวิชาที่ถอนแล้ว</h2>

      {droppedCourses.length === 0 ? (
        <div className="empty-state">
          <p>ยังไม่มีรายวิชาที่ถอน</p>
          <p>รายวิชาที่ถอนจะแสดงที่นี่</p>
        </div>
      ) : (
        <div className="dropped-course-list">
          {droppedCourses.map((course) => (
            <div key={course.id} className="dropped-course-item">
              <div className="dropped-course-info">
                <div className="dropped-course-header">
                  <span className="dropped-course-code">{course.courseCode}</span>
                  <span className="dropped-grade">W</span>
                </div>
                <div className="dropped-course-names">
                  <span className="dropped-name-thai">{course.thaiName}</span>
                  <span className="dropped-name-english">{course.englishName}</span>
                </div>
                <div className="dropped-course-details">
                  <span className="dropped-instructor">👨‍🏫 {course.instructor}</span>
                  <span className="dropped-credits">📊 {course.credits} หน่วยกิต</span>
                </div>
              </div>
              <div className="dropped-course-actions">
                <button
                  onClick={() => handleDelete(course.id, course.thaiName)}
                  className="delete-dropped-btn"
                  title="ลบรายวิชาที่ถอน"
                  type="button"
                >
                  🗑️ ลบ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {droppedCourses.length > 0 && (
        <div className="dropped-summary">
          <p className="dropped-count">
            📊 จำนวนวิชาที่ถอนทั้งหมด: <span>{droppedCourses.length}</span> วิชา
          </p>
          <p className="dropped-note">
            💡 รายวิชาที่ถอน (W) ไม่นำมาคำนวณ GPA
          </p>
        </div>
      )}
    </div>
  )
}

export default CourseDrop