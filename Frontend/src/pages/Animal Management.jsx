import { useState } from 'react';
import { api, errorMessage } from '../api';
import useLiveAnimals from '../hooks/useLiveAnimals';
import useLiveStats from '../hooks/useLiveStats';
import AnimalForm from '../components/AnimalForm';
import LiveBadge from '../components/LiveBadge';
import { SPECIES, STATUSES, statusLabel, fmtDate, ageText } from '../components/species';
import '../livestock.css';

export default function AnimalManagement() {
  const [filters, setFilters] = useState({ species: 'all', status: 'all', search: '' });
  const [editing, setEditing] = useState(null); // null = closed, {} = new, animal = edit
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [toast, setToast] = useState('');

  const { animals, loading, error, connected } = useLiveAnimals(filters);
  const stats = useLiveStats();

  const setFilter = (k, v) => setFilters((f) => ({ ...f, [k]: v }));

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const save = async (payload) => {
    setSaving(true);
    setFormError('');
    try {
      if (editing?._id) {
        await api.put(`/animals/${editing._id}`, payload);
        flash('Animal updated');
      } else {
        await api.post('/animals', payload);
        flash('Animal added');
      }
      setEditing(null);
    } catch (err) {
      setFormError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const quickStatus = async (a, status) => {
    try {
      await api.put(`/animals/${a._id}`, { status });
    } catch (err) {
      flash(errorMessage(err));
    }
  };

  const remove = async (a) => {
    if (!window.confirm(`Delete ${a.tagId}? This cannot be undone.`)) return;
    try {
      await api.delete(`/animals/${a._id}`);
      flash('Animal deleted');
    } catch (err) {
      flash(errorMessage(err));
    }
  };

  return (
    <main className="lv-page">
      <header className="lv-header">
        <div>
          <h1>Animal management</h1>
          <p className="muted">Add, update and track every cow, pig and chicken on the farm.</p>
        </div>
        <div className="header-actions">
          <LiveBadge connected={connected} />
          <button className="btn primary" onClick={() => { setFormError(''); setEditing({}); }}>
            Add animal
          </button>
        </div>
      </header>

      <section className="stat-row" aria-label="Herd summary">
        <button
          className={`stat ${filters.species === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('species', 'all')}
        >
          <span className="stat-num">{stats.total}</span>
          <span className="stat-label">All animals</span>
        </button>
        {Object.entries(SPECIES).map(([key, s]) => (
          <button
            key={key}
            className={`stat ${filters.species === key ? 'active' : ''}`}
            style={{ '--accent': s.color }}
            onClick={() => setFilter('species', key)}
          >
            <span className="stat-num">{stats.species[key].count}</span>
            <span className="stat-label">{s.emoji} {s.plural}</span>
          </button>
        ))}
        <div className="stat static attention">
          <span className="stat-num">{(stats.status.sick || 0) + (stats.status['under-treatment'] || 0)}</span>
          <span className="stat-label">Need attention</span>
        </div>
      </section>

      <section className="toolbar">
        <input
          type="search"
          placeholder="Search by tag, breed or location"
          value={filters.search}
          onChange={(e) => setFilter('search', e.target.value)}
          aria-label="Search animals"
        />
        <select value={filters.status} onChange={(e) => setFilter('status', e.target.value)} aria-label="Filter by status">
          <option value="all">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
        </select>
      </section>

      {error && <p className="form-error" role="alert">{error}</p>}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Tag</th><th>Species</th><th>Breed</th><th>Age</th><th>Weight</th>
              <th>Location</th><th>Status</th><th>Next vaccination</th><th />
            </tr>
          </thead>
          <tbody>
            {animals.map((a) => (
              <tr key={a._id}>
                <td className="strong">{a.tagId}</td>
                <td>
                  <span className="pill species" style={{ '--accent': SPECIES[a.species].color }}>
                    {SPECIES[a.species].emoji} {SPECIES[a.species].label}
                  </span>
                </td>
                <td>{a.breed || '—'}</td>
                <td>{ageText(a.dateOfBirth)}</td>
                <td>{a.weightKg ? `${a.weightKg} kg` : '—'}</td>
                <td>{a.location || '—'}</td>
                <td>
                  <select
                    className={`status-select ${a.status}`}
                    value={a.status}
                    onChange={(e) => quickStatus(a, e.target.value)}
                    aria-label={`Status of ${a.tagId}`}
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
                  </select>
                </td>
                <td>{fmtDate(a.nextVaccinationDate)}</td>
                <td className="row-actions">
                  <button className="btn small ghost" onClick={() => { setFormError(''); setEditing(a); }}>Edit</button>
                  <button className="btn small danger" onClick={() => remove(a)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {loading && <p className="empty">Loading animals…</p>}
        {!loading && animals.length === 0 && (
          <p className="empty">No animals match these filters. Add an animal or clear the search.</p>
        )}
      </div>

      {editing && (
        <AnimalForm
          animal={editing._id ? editing : null}
          saving={saving}
          error={formError}
          onSubmit={save}
          onClose={() => setEditing(null)}
        />
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}