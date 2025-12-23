import { ArrowLeft, Plus, Check, Trash2, Calendar } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedLayout from './AnimatedLayout'

const CourseDetail = ({ course, onBack, onUpdateCourse }) => {
    const [assignments, setAssignments] = useState(course.assignments || [])
    const [isAdding, setIsAdding] = useState(false)
    const [newAssignment, setNewAssignment] = useState({ title: '', due: '' })

    const handleAddAssignment = () => {
        if (!newAssignment.title) return
        const newItem = {
            id: Date.now(),
            title: newAssignment.title,
            due: newAssignment.due,
            status: 'Pending'
        }
        const updatedAssignments = [newItem, ...assignments]
        setAssignments(updatedAssignments)
        onUpdateCourse({ ...course, assignments: updatedAssignments })
        setNewAssignment({ title: '', due: '' })
        setIsAdding(false)
    }

    const toggleAssignment = (id) => {
        const updated = assignments.map(a =>
            a.id === id ? { ...a, status: a.status === 'Done' ? 'Pending' : 'Done' } : a
        )
        setAssignments(updated)
        onUpdateCourse({ ...course, assignments: updated })
    }

    const deleteAssignment = (e, id) => {
        e.stopPropagation()
        const updated = assignments.filter(a => a.id !== id)
        setAssignments(updated)
        onUpdateCourse({ ...course, assignments: updated })
    }

    return (
        <AnimatedLayout>
            <div style={{ padding: 'var(--spacing-xl)', maxWidth: '900px', margin: '0 auto' }}>
                <button
                    onClick={onBack}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)',
                        fontSize: '14px', fontWeight: 500
                    }}
                >
                    <ArrowLeft size={16} /> Back to Courses
                </button>

                <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                    <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>{course.code}</div>
                    <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>{course.name}</h1>
                    <div style={{ fontSize: '16px', color: 'var(--text-tertiary)' }}>{course.instructor}</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-md)' }}>
                    <h2 style={{ fontSize: '20px' }}>Assignments</h2>
                    <button
                        onClick={() => setIsAdding(true)}
                        style={{
                            backgroundColor: 'var(--text-primary)',
                            color: 'white',
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-sm)',
                            display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px'
                        }}
                    >
                        <Plus size={14} /> Add Assignment
                    </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                    <AnimatePresence>
                        {isAdding && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                style={{ overflow: 'hidden', marginBottom: '16px' }}
                            >
                                <div style={{
                                    display: 'flex', gap: '8px', alignItems: 'center',
                                    padding: 'var(--spacing-md)',
                                    backgroundColor: 'var(--bg-secondary)',
                                    borderRadius: 'var(--radius-sm)',
                                    border: '1px solid var(--border-subtle)'
                                }}>
                                    <input
                                        autoFocus
                                        placeholder="Assignment Title"
                                        value={newAssignment.title}
                                        onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                                        style={{ flex: 1 }}
                                    />
                                    <input
                                        type="date"
                                        value={newAssignment.due}
                                        onChange={(e) => setNewAssignment({ ...newAssignment, due: e.target.value })}
                                        style={{ width: '150px' }}
                                    />
                                    <button onClick={handleAddAssignment} style={{ padding: '8px', color: 'var(--text-primary)' }}><Check size={18} /></button>
                                </div>
                            </motion.div>
                        )}

                        {assignments.length === 0 && !isAdding && (
                            <div style={{ color: 'var(--text-tertiary)', fontStyle: 'italic', padding: '20px', textAlign: 'center', border: '1px dashed var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
                                No assignments yet. Add one to get started!
                            </div>
                        )}

                        {assignments.map(assign => (
                            <motion.div
                                key={assign.id}
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                style={{
                                    backgroundColor: 'white',
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-sm)',
                                    border: '1px solid var(--border-subtle)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    cursor: 'pointer'
                                }}
                                onClick={() => toggleAssignment(assign.id)}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                                    <div style={{
                                        width: '18px', height: '18px', borderRadius: '4px',
                                        border: `2px solid ${assign.status === 'Done' ? 'var(--text-primary)' : 'var(--border-subtle)'}`,
                                        backgroundColor: assign.status === 'Done' ? 'var(--text-primary)' : 'transparent',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        {assign.status === 'Done' && <Check size={12} color="white" />}
                                    </div>
                                    <span style={{
                                        textDecoration: assign.status === 'Done' ? 'line-through' : 'none',
                                        color: assign.status === 'Done' ? 'var(--text-tertiary)' : 'var(--text-primary)'
                                    }}>
                                        {assign.title}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    {assign.due && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                                            <Calendar size={12} /> {assign.due}
                                        </div>
                                    )}
                                    <button
                                        onClick={(e) => deleteAssignment(e, assign.id)}
                                        style={{ color: 'var(--text-tertiary)', padding: '4px' }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-tertiary)'}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </AnimatedLayout>
    )
}

export default CourseDetail
