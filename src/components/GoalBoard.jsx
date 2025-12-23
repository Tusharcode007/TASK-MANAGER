import { Plus, MoreHorizontal, ArrowRight, ArrowLeft, Clock, Percent, Play, Pause, Calendar, Trash2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedLayout from './AnimatedLayout'
import useLocalStorage from '../hooks/useLocalStorage'

const GoalBoard = () => {
    // Upgraded Data Model using ms for precision
    // { id, title, status, tag, accumulatedTime: number (ms), lastStartTime: number | null, targetHours: number, deadline: string }
    const [goals, setGoals] = useLocalStorage('academic-goals-v2', [
        { id: 1, title: 'Get an A in Calculus', status: 'In Progress', tag: 'Academic', accumulatedTime: 43200000, lastStartTime: null, targetHours: 50, deadline: '' }, // 12h
        { id: 2, title: 'Complete Senior Thesis', status: 'Not Started', tag: 'Research', accumulatedTime: 0, lastStartTime: null, targetHours: 100, deadline: '2025-05-01' },
    ])

    // Refresh control for active timers
    const [tick, setTick] = useState(0)
    useEffect(() => {
        const interval = setInterval(() => {
            // Only force re-render if something is running
            if (goals.some(g => g.lastStartTime)) {
                setTick(t => t + 1)
            }
        }, 1000)
        return () => clearInterval(interval)
    }, [goals])

    // Status Logic
    const columns = [
        { id: 'Not Started', label: 'To Do', color: 'var(--text-secondary)' },
        { id: 'In Progress', label: 'In Progress', color: 'var(--accent-blue, #0b6e99)' },
        { id: 'Done', label: 'Done', color: 'var(--accent-green, #0f7b6c)' }
    ]

    const [isAdding, setIsAdding] = useState(false)
    const [newGoal, setNewGoal] = useState({ title: '', targetHours: '', deadline: '' })

    const handleAddGoal = () => {
        if (!newGoal.title.trim()) return
        const goal = {
            id: Date.now(),
            title: newGoal.title,
            status: 'Not Started',
            tag: 'General',
            accumulatedTime: 0,
            lastStartTime: null,
            targetHours: newGoal.targetHours ? parseFloat(newGoal.targetHours) : 0,
            deadline: newGoal.deadline
        }
        setGoals([goal, ...goals])
        setNewGoal({ title: '', targetHours: '', deadline: '' })
        setIsAdding(false)
    }

    const moveGoal = (id, direction) => {
        setGoals(goals.map(g => {
            if (g.id !== id) return g
            const currentIndex = columns.findIndex(c => c.id === g.status)
            let newIndex = currentIndex + direction
            if (newIndex < 0) newIndex = 0
            if (newIndex >= columns.length) newIndex = columns.length - 1
            return { ...g, status: columns[newIndex].id }
        }))
    }

    const [deleteConfirmId, setDeleteConfirmId] = useState(null)

    const deleteGoal = (id) => {
        setGoals(goals.filter(g => g.id !== id))
        setDeleteConfirmId(null)
    }

    const toggleTimer = (e, id) => {
        e.stopPropagation()
        setGoals(goals.map(g => {
            if (g.id !== id) return g

            if (g.lastStartTime) {
                // Stop Timer
                const now = Date.now()
                const sessionTime = now - g.lastStartTime
                return { ...g, accumulatedTime: (g.accumulatedTime || 0) + sessionTime, lastStartTime: null }
            } else {
                // Start Timer
                return { ...g, lastStartTime: Date.now(), status: g.status === 'Not Started' ? 'In Progress' : g.status }
            }
        }))
    }

    const formatTime = (ms) => {
        const seconds = Math.floor((ms / 1000) % 60)
        const minutes = Math.floor((ms / (1000 * 60)) % 60)
        const hours = Math.floor(ms / (1000 * 60 * 60))

        if (hours > 0) return `${hours}h ${minutes}m`
        return `${minutes}m ${seconds}s`
    }

    return (
        <AnimatedLayout>
            <div
                onClick={() => setDeleteConfirmId(null)}
                style={{ padding: 'var(--spacing-xl)', maxWidth: '1200px', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column' }}
            >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-xl)' }}>
                    <div>
                        <h1 style={{ fontSize: '32px', marginBottom: 'var(--spacing-xs)' }}>Board</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>manage your academic goals.</p>
                    </div>
                    <button
                        onClick={() => setIsAdding(true)}
                        style={{
                            backgroundColor: 'var(--text-primary)',
                            color: 'var(--bg-primary)',
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-sm)',
                            display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 500
                        }}
                    >
                        <Plus size={16} /> New Goal
                    </button>
                </div>

                {isAdding && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{ marginBottom: 'var(--spacing-lg)', maxWidth: '500px' }}
                    >
                        <div style={{
                            padding: 'var(--spacing-md)', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)',
                            display: 'flex', flexDirection: 'column', gap: '12px'
                        }}>
                            <input
                                autoFocus placeholder="Goal Title"
                                value={newGoal.title}
                                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                                style={{ fontSize: '14px', padding: '8px', border: '1px solid var(--border-subtle)', borderRadius: '4px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                            />
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <input
                                    type="number" placeholder="Target Hours (e.g. 50)"
                                    value={newGoal.targetHours}
                                    onChange={(e) => setNewGoal({ ...newGoal, targetHours: e.target.value })}
                                    style={{ flex: 1, fontSize: '13px', padding: '8px', border: '1px solid var(--border-subtle)', borderRadius: '4px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                                />
                                <input
                                    type="date"
                                    value={newGoal.deadline}
                                    onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                                    style={{ flex: 1, fontSize: '13px', padding: '8px', border: '1px solid var(--border-subtle)', borderRadius: '4px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                                />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
                                <button onClick={() => setIsAdding(false)} style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Cancel</button>
                                <button onClick={handleAddGoal} style={{ fontSize: '13px', padding: '6px 16px', backgroundColor: 'var(--text-primary)', color: 'var(--bg-primary)', borderRadius: '4px' }}>Create Goal</button>
                            </div>
                        </div>
                    </motion.div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-lg)', alignItems: 'start', flex: 1 }}>
                    {columns.map(col => (
                        <div key={col.id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                                <span style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-secondary)', fontSize: '12px', color: 'var(--text-primary)' }}>
                                    {goals.filter(g => g.status === col.id).length}
                                </span>
                                {col.label}
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)', minHeight: '100px' }}>
                                <AnimatePresence>
                                    {goals.filter(g => g.status === col.id).map(goal => {
                                        const currentTotal = (goal.accumulatedTime || 0) + (goal.lastStartTime ? (Date.now() - goal.lastStartTime) : 0);
                                        const totalHours = currentTotal / (1000 * 60 * 60);
                                        const progress = goal.targetHours ? Math.min(100, (totalHours / goal.targetHours) * 100) : 0;

                                        return (
                                            <motion.div
                                                layoutId={goal.id} key={goal.id}
                                                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                                                style={{
                                                    backgroundColor: 'var(--bg-primary)', padding: '12px', borderRadius: 'var(--radius-sm)',
                                                    border: `1px solid ${goal.lastStartTime ? 'var(--text-primary)' : 'var(--border-subtle)'}`,
                                                    boxShadow: goal.lastStartTime ? '0 4px 12px rgba(0,0,0,0.1)' : 'var(--shadow-card)',
                                                    transition: 'border-color 0.3s ease'
                                                }}
                                            >
                                                {/* Header */}
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                                    <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>{goal.title}</div>
                                                    <button
                                                        onClick={(e) => toggleTimer(e, goal.id)}
                                                        style={{
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                            width: '24px', height: '24px', borderRadius: '50%',
                                                            backgroundColor: goal.lastStartTime ? 'var(--text-primary)' : 'var(--bg-secondary)',
                                                            color: goal.lastStartTime ? 'var(--bg-primary)' : 'var(--text-secondary)'
                                                        }}
                                                    >
                                                        {goal.lastStartTime ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
                                                    </button>
                                                </div>

                                                {/* Progress / Timer Display */}
                                                <div style={{ marginBottom: '12px' }}>
                                                    {goal.targetHours > 0 ? (
                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-secondary)' }}>
                                                                <span>{formatTime(currentTotal)}</span>
                                                                <span>{goal.targetHours}h Goal</span>
                                                            </div>
                                                            <div style={{ height: '4px', backgroundColor: 'var(--bg-secondary)', borderRadius: '2px', overflow: 'hidden' }}>
                                                                <div style={{ height: '100%', width: `${progress}%`, backgroundColor: goal.lastStartTime ? 'var(--text-primary)' : 'var(--accent-green, #0f7b6c)' }}></div>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 500, color: goal.lastStartTime ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                                                            <Clock size={14} />
                                                            {formatTime(currentTotal)} visited
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Footer Stats / deadline */}
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>
                                                    <div style={{ display: 'flex', gap: '8px', fontSize: '11px', color: 'var(--text-tertiary)' }}>
                                                        {goal.deadline && (
                                                            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                                                                <Calendar size={10} /> {new Date(goal.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                                            </span>
                                                        )}
                                                        <span style={{ backgroundColor: 'var(--bg-secondary)', padding: '1px 4px', borderRadius: '3px' }}>{goal.tag}</span>
                                                    </div>

                                                    {/* Move & Delete Controls */}
                                                    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                        {col.id !== 'Not Started' && (
                                                            <button onClick={(e) => { e.stopPropagation(); moveGoal(goal.id, -1); }} style={{ padding: '4px', color: 'var(--text-tertiary)' }}><ArrowLeft size={14} /></button>
                                                        )}
                                                        {col.id !== 'Done' && (
                                                            <button onClick={(e) => { e.stopPropagation(); moveGoal(goal.id, 1); }} style={{ padding: '4px', color: 'var(--text-tertiary)' }}><ArrowRight size={14} /></button>
                                                        )}

                                                        <div style={{ width: '1px', height: '12px', backgroundColor: 'var(--border-subtle)', margin: '0 4px' }}></div>

                                                        {deleteConfirmId === goal.id ? (
                                                            <button
                                                                onClick={(e) => { e.stopPropagation(); deleteGoal(goal.id); }}
                                                                style={{ padding: '0px 8px', height: '20px', fontSize: '10px', backgroundColor: '#ef4444', color: 'white', borderRadius: '4px', display: 'flex', alignItems: 'center', transition: 'all 0.2s ease' }}
                                                            >
                                                                Confirm
                                                            </button>
                                                        ) : (
                                                            <button
                                                                onClick={(e) => { e.stopPropagation(); setDeleteConfirmId(goal.id); }}
                                                                style={{ padding: '4px', color: 'var(--text-tertiary)', opacity: 0.6 }}
                                                                onMouseEnter={(e) => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.opacity = 1; }}
                                                                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-tertiary)'; e.currentTarget.style.opacity = 0.6; }}
                                                                title="Delete Goal"
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </AnimatePresence>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AnimatedLayout>
    )
}

export default GoalBoard
