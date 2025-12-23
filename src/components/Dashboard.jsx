import { Clock, AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react'
import AnimatedLayout from './AnimatedLayout'
import useLocalStorage from '../hooks/useLocalStorage'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

const Dashboard = () => {
    // Read directly from storage - note key change to v2
    const [goals] = useLocalStorage('academic-goals-v2', [])
    const [courses] = useLocalStorage('academic-courses', [])

    const activeGoals = goals.filter(g => g.status !== 'Done').length
    const activeAssignments = courses.reduce((acc, course) => {
        return acc + (course.assignments ? course.assignments.filter(a => a.status !== 'Done').length : 0)
    }, 0)

    // Calculate total hours from ms
    const totalHours = goals.reduce((acc, goal) => acc + ((goal.accumulatedTime || 0) / (1000 * 60 * 60)), 0)

    const stats = [
        {
            label: 'Active Goals',
            value: activeGoals,
            icon: <CheckCircle2 size={24} />,
            color: 'var(--accent-blue-text)',
            bg: 'var(--accent-blue)'
        },
        {
            label: 'Assignments Due',
            value: activeAssignments,
            icon: <Clock size={24} />,
            color: 'var(--accent-amber-text)',
            bg: 'var(--accent-amber)'
        },
        {
            label: 'Hours Invested',
            value: totalHours.toFixed(1),
            icon: <TrendingUp size={24} />,
            color: 'var(--accent-emerald-text)',
            bg: 'var(--accent-emerald)'
        },
    ]

    // Prepare chart data
    const chartData = goals
        .map(g => ({
            name: g.title.length > 15 ? g.title.substring(0, 12) + '...' : g.title,
            hours: parseFloat(((g.accumulatedTime || 0) / (1000 * 60 * 60)).toFixed(2))
        }))
        .sort((a, b) => b.hours - a.hours)
        .slice(0, 5)

    return (
        <AnimatedLayout>
            <div style={{ padding: 'var(--spacing-xl)', maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                    <h1 style={{ fontSize: '32px', marginBottom: 'var(--spacing-xs)' }}>Good afternoon, Student</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Here is what's happening today.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
                    {stats.map((stat, index) => (
                        <div key={index} style={{
                            backgroundColor: 'var(--bg-surface)',
                            padding: 'var(--spacing-lg)',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-subtle)',
                            boxShadow: 'var(--shadow-card)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-md)',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = 'var(--shadow-hover)'
                                e.currentTarget.style.transform = 'translateY(-2px)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = 'var(--shadow-card)'
                                e.currentTarget.style.transform = 'translateY(0)'
                            }}
                        >
                            <div style={{
                                width: '48px', height: '48px',
                                borderRadius: '12px',
                                backgroundColor: stat.bg,
                                color: stat.color,
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                {stat.icon}
                            </div>
                            <div>
                                <div style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>{stat.label}</div>
                                <div style={{ fontSize: '32px', fontWeight: 700, lineHeight: 1 }}>{stat.value}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: 'var(--spacing-xl)', flexWrap: 'wrap' }}>
                    {/* Productivity Chart */}
                    <div style={{ flex: 2, minWidth: '300px', height: '350px', backgroundColor: 'var(--bg-surface)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
                        <h2 style={{ fontSize: '18px', marginBottom: 'var(--spacing-lg)', fontWeight: 600 }}>Productivity Hours</h2>
                        {totalHours > 0 ? (
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                                    <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)', color: 'var(--text-primary)' }}
                                        cursor={{ fill: 'var(--bg-hover)' }}
                                    />
                                    <Bar dataKey="hours" fill="var(--text-primary)" radius={[4, 4, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div style={{ height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)', border: '1px dashed var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
                                Start the timer on your goals to see the chart!
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AnimatedLayout>
    )
}

export default Dashboard
