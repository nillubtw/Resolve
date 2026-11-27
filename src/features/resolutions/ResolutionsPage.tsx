import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { repository } from '../../data/repository'
import type { Resolution, ResolutionDraft, ProgressEntry } from '../../domain/types'
import { ResolutionForm } from './ResolutionForm'
import { totalProgress } from '../../domain/progress'
import { ProgressBar } from '../../components/ProgressBar'
import { ErrorMessage } from '../../components/ErrorMessage'

export function ResolutionsPage() {
  const navigate = useNavigate(); const { id } = useParams(); const isForm = location.hash.includes('/new') || location.hash.includes('/edit')
  const [resolutions, setResolutions] = useState<Resolution[]>([]); const [entries, setEntries] = useState<ProgressEntry[]>([]); const [showArchived, setShowArchived] = useState(false); const [error, setError] = useState('')
  async function refresh() { const [r,e] = await Promise.all([repository.resolutions(), repository.entries()]); setResolutions(r); setEntries(e) }
  useEffect(() => { void refresh().catch(() => setError('Could not load resolutions from local storage.')) }, [])
  const current = resolutions.find(r => r.id === id)
  if (isForm) return <section><Link to="/resolutions" className="text-sm underline">← Resolutions</Link><h1 className="page-title">{id ? 'Edit resolution' : 'New resolution'}</h1>{current ? <ResolutionForm initial={current} onCancel={() => navigate('/resolutions')} onSave={async draft => { await repository.saveResolution(draft, id); navigate(`/resolutions/${id}`) }} /> : id ? <ErrorMessage>Resolution not found.</ErrorMessage> : <ResolutionForm onCancel={() => navigate('/resolutions')} onSave={async (draft: ResolutionDraft) => { const newId = await repository.saveResolution(draft); navigate(`/resolutions/${newId}`) }} />}</section>
  const visible = resolutions.filter(r => showArchived ? r.archived : !r.archived)
  return <section><div className="page-heading-row"><div className="page-heading-copy"><h1 className="page-title">Resolutions</h1><p>Outcomes you want to make measurable.</p></div><Link className="button-primary" to="/resolutions/new">＋ New resolution</Link></div>
    {error && <ErrorMessage>{error}</ErrorMessage>}<div className="filter-row"><div className="tabs"><button className={`tab${!showArchived ? ' active' : ''}`} onClick={() => setShowArchived(false)}>Active</button><button className={`tab${showArchived ? ' active' : ''}`} onClick={() => setShowArchived(true)}>Archived</button></div><span className="panel-kicker">{visible.length} {visible.length === 1 ? 'resolution' : 'resolutions'}</span></div>
    {visible.length === 0 ? <p className="list-empty">{showArchived ? 'No active resolutions.' : 'No resolutions yet. Add one to give your progress a clear target.'}</p> : <ul className="record-list">{visible.map(r => { const total = totalProgress(entries.filter(e => e.resolutionId === r.id)); const pct = r.target > 0 ? total / r.target * 100 : 0; return <li key={r.id} className="record-card"><div className="record-card-main"><div className="record-title-line"><Link className="record-title" to={`/resolutions/${r.id}`}>{r.title}</Link>{r.category && <span className="record-category">{r.category}</span>}</div><p className="record-meta">{total} of {r.target} {r.unit}</p><ProgressBar percent={pct} label={`${r.title} progress`} /></div><div className="record-actions"><button className="text-action" onClick={async () => { try { await repository.archiveResolution(r.id, !r.archived); await refresh() } catch { setError('Could not update archive status.') } }}>{r.archived ? 'Restore' : 'Archive'}</button></div></li> })}</ul>}</section>
}
