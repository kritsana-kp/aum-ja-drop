import React, { useState, useEffect } from 'react'
import { useCourseStore, type StudentInfo } from '../store/courseStore'

const StudentInfoForm: React.FC = () => {
  const { studentInfo, setStudentInfo } = useCourseStore()
  
  const [formData, setFormData] = useState<StudentInfo>({
    title: '',
    firstName: '',
    lastName: '',
    studentId: ''
  })

  // Load existing student info when component mounts
  useEffect(() => {
    if (studentInfo.studentId) {
      setFormData(studentInfo)
    }
  }, [studentInfo])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.firstName.trim() && formData.lastName.trim() && formData.studentId.trim()) {
      setStudentInfo(formData)
      
      // Auto-blur form elements
      const form = e.currentTarget
      const inputs = form.querySelectorAll('input, select')
      inputs.forEach(input => (input as HTMLElement).blur())
    }
  }

  const titleOptions = [
    { value: '', label: 'เลือกคำนำหน้า' },
    { value: 'นาย', label: 'นาย' },
    { value: 'นาง', label: 'นาง' },
    { value: 'นางสาว', label: 'นางสาว' },
    { value: 'ดร.', label: 'ดร.' },
    { value: 'ผศ.ดร.', label: 'ผศ.ดร.' },
    { value: 'รศ.ดร.', label: 'รศ.ดร.' },
    { value: 'ศ.ดร.', label: 'ศ.ดร.' }
  ]

  return (
    <div className="student-info-section">
      <h2 className="section-title">👤 ข้อมูลนักศึกษา</h2>
      
      {/* Display saved student info */}
      {studentInfo.studentId && (
        <div className="student-display">
          <div className="student-name">
            <span className="name-text">
              {studentInfo.title} {studentInfo.firstName} {studentInfo.lastName}
            </span>
            <span className="student-id-text">
              รหัสนักศึกษา: {studentInfo.studentId}
            </span>
          </div>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-row">
          <div className="form-group title-group">
            <label>คำนำหน้า</label>
            <select
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="form-select"
              required
            >
              {titleOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>ชื่อ</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="ชื่อจริง"
              className="form-input"
              maxLength={50}
              required
            />
          </div>
          
          <div className="form-group">
            <label>นามสกุล</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              placeholder="นามสกุล"
              className="form-input"
              maxLength={50}
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>รหัสนักศึกษา</label>
            <input
              type="text"
              name="studentId"
              value={formData.studentId}
              onChange={handleInputChange}
              placeholder="เช่น 64010001"
              className="form-input"
              maxLength={15}
              pattern="[0-9]*"
              required
            />
          </div>
        </div>
        
        <button type="submit" className="save-student-btn">
          💾 บันทึกข้อมูลนักศึกษา
        </button>
      </form>
    </div>
  )
}

export default StudentInfoForm