import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

function Mark() { return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 17.5 10 12l3.2 3 5.8-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M15.5 8H19v3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span> }
function NavIcon({ name }: { name: 'today' | 'goals' | 'habits' }) {
  const paths = { today: <><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 4h2"/></>, goals: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/></>, habits: <><path d="m5 12 4 4L19 6"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/></> }
  return <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export function Layout() {
  const [dark, setDark] = useState(false)
  return <div className={`app-shell${dark ? ' dark-theme' : ''}`}>
    <aside className="sidebar">
      <NavLink to="/" className="brand"><Mark /><span><strong>Resolve</strong><small>PERSONAL TRACKER</small></span></NavLink>
      <p className="nav-caption">WORKSPACE</p>
      <nav aria-label="Main navigation" className="side-nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'side-link active' : 'side-link'}><NavIcon name="today" /><span>Today</span></NavLink>
        <NavLink to="/resolutions" className={({ isActive }) => isActive ? 'side-link active' : 'side-link'}><NavIcon name="goals" /><span>Resolutions</span></NavLink>
        <NavLink to="/habits" className={({ isActive }) => isActive ? 'side-link active' : 'side-link'}><NavIcon name="habits" /><span>Habits</span></NavLink>
      </nav>
      <div className="sidebar-note"><span className="note-rule" /><p>A little progress, made visible.</p></div>
      <div className="sidebar-footer">Your data stays on this device.</div>
      <button className="theme-toggle" onClick={() => setDark(value => !value)} aria-label="Toggle dark theme">{dark ? '☼ Light appearance' : '◐ Dark appearance'}</button>
    </aside>
    <div className="workspace"><header className="mobile-header"><NavLink to="/" className="brand"><Mark /><strong>Resolve</strong></NavLink><nav aria-label="Main navigation" className="mobile-nav"><NavLink to="/" end>Today</NavLink><NavLink to="/resolutions">Resolutions</NavLink><NavLink to="/habits">Habits</NavLink></nav><button className="mobile-theme-toggle" onClick={() => setDark(value => !value)} aria-label="Toggle dark theme">◐</button></header>
      <main className="main-content"><div className="page-container"><Outlet /></div></main>
    </div>
  </div>
}
