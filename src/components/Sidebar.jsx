import { LayoutDashboard, Target, BookOpen, Moon, Sun } from 'lucide-react'
import { useState, useEffect } from 'react'

const Sidebar = ({ currentView, onViewChange }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'goals', label: 'Goals', icon: Target },
        { id: 'courses', label: 'Courses', icon: BookOpen },
    ]

    const [isDark, setIsDark] = useState(() => {
        try {
            return localStorage.getItem('theme') === 'dark'
        } catch (e) {
            return false
        }
    })

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark')
            localStorage.setItem('theme', 'dark')
        } else {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
        }
    }, [isDark])

    return (
        <aside style={{
            width: '240px',
            backgroundColor: 'var(--bg-secondary)',
            borderRight: '1px solid var(--border-subtle)',
            height: '100vh',
            padding: 'var(--spacing-md) var(--spacing-xs)',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0
        }}>
            <div style={{
                paddingLeft: 'var(--spacing-md)',
                paddingBottom: 'var(--spacing-lg)',
                fontWeight: 600,
                color: 'var(--text-primary)',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
            }}>
                <div style={{ width: 20, height: 20, background: 'var(--text-primary)', borderRadius: '4px', color: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>A</div>
                Academic
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {menuItems.map((item) => {
                    const Icon = item.icon
                    const isActive = currentView === item.id
                    return (
                        <button
                            key={item.id}
                            onClick={() => onViewChange(item.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '6px 12px',
                                borderRadius: 'var(--radius-sm)',
                                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                                backgroundColor: isActive ? 'rgba(0,0,0,0.04)' : 'transparent',
                                fontSize: '14px',
                                textAlign: 'left',
                                transition: 'background-color 0.1s ease, color 0.1s ease'
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.backgroundColor = 'var(--bg-hover)'
                                    e.currentTarget.style.color = 'var(--text-primary)'
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.backgroundColor = 'transparent'
                                    e.currentTarget.style.color = 'var(--text-secondary)'
                                }
                            }}
                        >
                            <Icon size={18} strokeWidth={2} />
                            {item.label}
                        </button>
                    )
                })}
            </nav>

            <div style={{ marginTop: 'auto', paddingTop: 'var(--spacing-md)' }}>
                <button
                    onClick={() => setIsDark(!isDark)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '6px 12px',
                        width: '100%',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-secondary)',
                        fontSize: '14px',
                        textAlign: 'left'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--bg-hover)'
                        e.currentTarget.style.color = 'var(--text-primary)'
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent'
                        e.currentTarget.style.color = 'var(--text-secondary)'
                    }}
                >
                    {isDark ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
                    {isDark ? 'Light Mode' : 'Dark Mode'}
                </button>
            </div>
        </aside>
    )
}

export default Sidebar
