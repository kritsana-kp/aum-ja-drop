import React from 'react'
import { useCourseStore, type Course } from '../store/courseStore'

interface DropButtonProps {
  course: Course
}

const DropButton: React.FC<DropButtonProps> = ({ course }) => {
  const dropCourse = useCourseStore((state) => state.dropCourse)

  const handleDrop = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Add haptic feedback if available
    if ('vibrate' in navigator) {
      navigator.vibrate(50)
    }
    
    // Confirm before dropping
    const confirmed = window.confirm(
      `คุณต้องการถอนรายวิชา "${course.thaiName}" (${course.courseCode}) หรือไม่?`
    )
    
    if (confirmed) {
      dropCourse(course.id)
    }
  }

  return (
    <button
      onClick={handleDrop}
      className="drop-btn"
      title={`ถอนรายวิชา ${course.courseCode}`}
      type="button"
    >
      📤 ถอน
    </button>
  )
}

export default DropButton