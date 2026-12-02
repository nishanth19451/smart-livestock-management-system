import { useEffect, useMemo, useState } from 'react';
import { api, errorMessage } from '../api';
import useLiveAnimals from '../hooks/useLiveAnimals';
import useLiveStats from '../hooks/useLiveStats';
import LiveBadge from '../components/LiveBadge';
import { SPECIES, fmtDate } from '../components/species';
import '../livestock.css';

const DAY = 24 * 60 * 60 * 1000;

export default function AnimalInformation() {
  const [speciesList, setSpeciesList] = useState([]);
  const [active, setActive] = useState('cow');
  const [loadError, setLoadError] = useState('');

  const stats = useLiveStats();
  const { animals, connected } = useLiveAnimals({ species: active, status: 'all', search: '' });

  useEffect(() => {
    api.get('/species').then((r) => setSpeciesList(r.data)).catch((e) => setLoadError(errorMessage(e)));
  }, []);

  const info = speciesList.find((s) => s.key === active);
  const meta = SPECIES[active];
  const live = stats.species[active];

  const attention = useMemo(
    () => animals.filter((a) => a.status === 'sick' || a.status === 'under-treatment'),
    [animals]
  );
  const dueSoon = useMemo(
    () =>
      animals
        .filter((a) => a.nextVaccinationDate && new Date(a.nextVaccinationDate) - Date.now() < 14 * DAY && a.status !== 'sold')
        .sort((a, b) => new Date(a.nextVaccinationDate) - new Date(b.nextVaccinationDate)),
    [animals]
  );

  return (
    <main className="lv-page" style={{ '--accent': meta.color }}>
      <header className="lv-header">
        <div>
          <h1>Animal information</h1>
          <p className="muted">Feeding, housing, health and vaccination guidance for each species you keep.</p>
        </div>
        <LiveBadge connected={connected} />
      </header>

      <nav className="tabs" role="tablist" aria-label="Species">
        {Object.entries(SPECIES).map(([key, s]) => (
          <button
            key={key}
            role="tab"
            aria-selected={active === key}
            className={`tab ${active === key ? 'active' : ''}`}
            style={{ '--accent': s.color }}
            onClick={() => setActive(key)}
          >
            {s.emoji} {s.label}
            <span className="tab-count">{stats.species[key].count}</span>
          </button>
        ))}
      </nav>

      {loadError && <p className="form-error" role="alert">{loadError}</p>}

      <section className="farm-panel">
        <h2>On your farm right now</h2>
        <div className="farm-numbers">
          <div><strong>{live.count}</strong><span>{meta.plural} in total</span></div>
          <div><strong>{live.avgWeight || '—'}{live.avgWeight ? ' kg' : ''}</strong><span>Average weight</span></div>
          <div><strong>{attention.length}</strong><span>Sick or under treatment</span></div>
          <div><strong>{dueSoon.length}</strong><span>Vaccination due in 14 days</span></div>
        </div>

        {(attention.length > 0 || dueSoon.length > 0) && (
          <div className="farm-lists">
            {attention.length > 0 && (
              <div>
                <h3>Needs attention</h3>
                <ul>
                  {attention.slice(0, 6).map((a) => (
                    <li key={a._id}>{a.tagId} <span className="muted">· {a.status.replace('-', ' ')}{a.location ? ` · ${a.location}` : ''}</span></li>
                  ))}
                </ul>
              </div>
            )}
            {dueSoon.length > 0 && (
              <div>
                <h3>Vaccinations coming up</h3>
                <ul>
                  {dueSoon.slice(0, 6).map((a) => (
                    <li key={a._id}>{a.tagId} <span className="muted">· {fmtDate(a.nextVaccinationDate)}</span></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </section>

      {!info ? (
        !loadError && <p className="empty">Loading species information…</p>
      ) : (
        <div className="info-grid">
          <article className="info-card wide">
            <h2>{info.name}</h2>
            <p className="muted italic">{info.scientificName}</p>
            <dl className="facts">
              <div><dt>Kept for</dt><dd>{info.purpose.join(', ')}</dd></div>
              <div><dt>Lifespan</dt><dd>{info.lifespan}</dd></div>
              <div><dt>Maturity</dt><dd>{info.maturity}</dd></div>
              <div><dt>{active === 'chicken' ? 'Hatching' : 'Gestation'}</dt><dd>{info.gestation}</dd></div>
              <div><dt>Adult weight</dt><dd>{info.adultWeight}</dd></div>
              <div><dt>Water</dt><dd>{info.water}</dd></div>
            </dl>
          </article>

          <article className="info-card">
            <h3>Feeding</h3>
            <p>{info.feed.summary}</p>
            <ul>{info.feed.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </article>

          <article className="info-card">
            <h3>Housing</h3>
            <ul>{info.housing.map((i) => <li key={i}>{i}</li>)}</ul>
          </article>

          <article className="info-card">
            <h3>Vaccination schedule</h3>
            <table className="mini">
              <tbody>
                {info.vaccination.map((v) => (
                  <tr key={v.vaccine}><td>{v.vaccine}</td><td>{v.schedule}</td></tr>
                ))}
              </tbody>
            </table>
          </article>

          <article className="info-card">
            <h3>Common diseases</h3>
            <ul className="disease">
              {info.diseases.map((d) => (
                <li key={d.name}><strong>{d.name}.</strong> {d.note}</li>
              ))}
            </ul>
          </article>

          <article className="info-card wide">
            <h3>Daily health checks</h3>
            <div className="chips">{info.dailyChecks.map((c) => <span key={c} className="chip">{c}</span>)}</div>
            <p className="muted note">
              These are typical ranges for general guidance. Vaccine schedules and doses differ by region and
              farm, so confirm them with your local veterinarian.
            </p>
          </article>
        </div>
      )}
    </main>
  );
}