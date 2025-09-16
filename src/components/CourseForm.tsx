import React, { useState } from 'react'
import { useCourseStore } from '../store/courseStore'

const CourseForm: React.FC = () => {
  const [formData, setFormData] = useState({
    courseCode: '',
    thaiName: '',
    englishName: '',
    credits: 1,
    instructor: '',
    grade: 'A'
  })

  const addCourse = useCourseStore((state) => state.addCourse)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.courseCode.trim() && formData.thaiName.trim() && formData.englishName.trim() && formData.instructor.trim()) {
      addCourse(formData)
      setFormData({
        courseCode: '',
        thaiName: '',
        englishName: '',
        credits: 1,
        instructor: '',
        grade: 'A'
      })
      
      // Auto-blur input on submission
      const form = e.currentTarget
      const inputs = form.querySelectorAll('input, select')
      inputs.forEach(input => (input as HTMLElement).blur())
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'credits' ? parseInt(value) : value
    }))
  }

  const gradeOptions = ['A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F', 'I', 'P']

  return (
    <div className="course-form-section">
      <h2 className="section-title">📚 เพิ่มรายวิชา</h2>
      <form onSubmit={handleSubmit} className="course-form">
        <div className="form-row">
          <div className="form-group">
            <label>รหัสวิชา</label>
            <input
              type="text"
              name="courseCode"
              value={formData.courseCode}
              onChange={handleInputChange}
              placeholder="เช่น CS101"
              className="form-input"
              maxLength={10}
              required
            />
          </div>
          <div className="form-group">
            <label>หน่วยกิต</label>
            <select
              name="credits"
              value={formData.credits}
              onChange={handleInputChange}
              className="form-select"
              required
            >
              {[1, 2, 3, 4, 5, 6].map(credit => (
                <option key={credit} value={credit}>{credit}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>เกรด</label>
            <select
              name="grade"
              value={formData.grade}
              onChange={handleInputChange}
              className="form-select"
              required
            >
              {gradeOptions.map(grade => (
                <option key={grade} value={grade}>{grade}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>ชื่อวิชา (ไทย)</label>
            <input
              type="text"
              name="thaiName"
              value={formData.thaiName}
              onChange={handleInputChange}
              placeholder="ชื่อวิชาภาษาไทย"
              className="form-input"
              maxLength={100}
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>ชื่อวิชา (อังกฤษ)</label>
            <input
              type="text"
              name="englishName"
              value={formData.englishName}
              onChange={handleInputChange}
              placeholder="Course Name in English"
              className="form-input"
              maxLength={100}
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>ชื่ออาจารย์ผู้สอน</label>
            <input
              type="text"
              name="instructor"
              value={formData.instructor}
              onChange={handleInputChange}
              placeholder="ชื่ออาจารย์"
              className="form-input"
              maxLength={100}
              required
            />
          </div>
        </div>
        
        <button type="submit" className="submit-btn">
          ⚡ เพิ่มรายวิชา
        </button>
      </form>
    </div>
  )
}

export default CourseForm