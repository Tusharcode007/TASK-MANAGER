import { Book } from 'lucide-react'
import AnimatedLayout from './AnimatedLayout'
import useLocalStorage from '../hooks/useLocalStorage'
import { useState } from 'react'
import CourseDetail from './CourseDetail'

const Courses = () => {
    const [courses, setCourses] = useLocalStorage('academic-courses', [
        { id: 1, code: 'CS101', name: 'Intro to Computer Science', instructor: 'Dr. Smith', assignments: [] },
        { id: 2, code: 'MATH202', name: 'Calculus II', instructor: 'Prof. Johnson', assignments: [] },
    ])

    const [selectedCourseId, setSelectedCourseId] = useState(null)

    const handleUpdateCourse = (updatedCourse) => {
        setCourses(courses.map(c => c.id === updatedCourse.id ? updatedCourse : c))
    }

    if (selectedCourseId) {
        const course = courses.find(c => c.id === selectedCourseId)
        return <CourseDetail
            course={course}
            onBack={() => setSelectedCourseId(null)}
            onUpdateCourse={handleUpdateCourse}
        />
    }

    return (
        <AnimatedLayout>
            <div style={{ padding: 'var(--spacing-xl)', maxWidth: '900px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '32px', marginBottom: 'var(--spacing-xl)' }}>Courses</h1>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 'var(--spacing-md)' }}>
                    {courses.map(course => (
                        <div key={course.id} style={{
                            backgroundColor: 'white',
                            padding: '0',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-subtle)',
                            overflow: 'hidden',
                            transition: 'box-shadow 0.2s',
                            cursor: 'pointer'
                        }}
                            onClick={() => setSelectedCourseId(course.id)}
                            onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-card)'}
                            onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                        >
                            <div style={{ height: '60px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border-subtle)' }}>
                                <Book size={24} color={'var(--text-primary)'} strokeWidth={1.5} />
                            </div>
                            <div style={{ padding: 'var(--spacing-md)' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', letterSpacing: '0.05em' }}>{course.code}</div>
                                <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>{course.name}</div>
                                <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>{course.instructor}</div>
                                {course.assignments && course.assignments.length > 0 && (
                                    <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-secondary)', padding: '4px 8px', borderRadius: '4px', display: 'inline-block' }}>
                                        {course.assignments.filter(a => a.status !== 'Done').length} Active Assignments
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AnimatedLayout>
    )
}

export default Courses
