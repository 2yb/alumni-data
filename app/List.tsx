'use client';
import { useState } from 'react';

export default function List({ rows }: { rows: string[][] }) {
  const [q, setQ] = useState('');
  const shown = rows.filter(r => r.join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <section className="directory-content" aria-labelledby="directory-heading">
      <div className="directory-toolbar">
        <div>
          <h2 id="directory-heading">The directory</h2>
          <p aria-live="polite">{shown.length} of {rows.length} alumni</p>
        </div>
        <div className="search-wrap">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, batch or city" aria-label="Search alumni" />
        </div>
      </div>
      {rows.length === 0 ? (
        <div className="empty-state"><span aria-hidden="true">✦</span><h3>No alumni records yet.</h3><p>Alumni will appear here once they are added to the directory.</p></div>
      ) : shown.length === 0 ? (
        <div className="empty-state"><span aria-hidden="true">⌕</span><h3>No matching alumni found.</h3><p>Try a different name, batch, or city.</p><button type="button" onClick={() => setQ('')}>Clear search</button></div>
      ) : (
        <div className="alumni-grid">
          {shown.map(([time, name, year, mobile, job, city, father, email, address, memory], i) => {
            const initials = name?.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase() || 'A';
            return (
              <article className="alumni-card" key={`${time}-${mobile}-${i}`}>
                <div className="card-top">
                  <div className="avatar" aria-hidden="true">{initials}</div>
                  {year && <span className="batch-tag">BATCH OF {year}</span>}
                </div>
                <div className="card-identity">
                  <h3>{name || 'Alumnus'}</h3>
                  <p>{job || 'JNV alumnus'}{city && <><span className="text-divider" aria-hidden="true"> · </span>{city}</>}</p>
                  {mobile && <p className="card-phone">{mobile}</p>}
                </div>
                {(father || email || address || memory) && (
                  <div className="card-details">
                    {father && <p><span>Father</span>{father}</p>}
                    {email && <p><span>Email</span><a href={`mailto:${email}`}>{email}</a></p>}
                    {address && <p><span>Address</span>{address}</p>}
                    {memory && <details className="memory"><summary>Read message</summary><blockquote>{memory}</blockquote></details>}
                  </div>
                )}
                {mobile && (
                  <div className="card-actions">
                    <a className="call-link" href={`tel:${mobile}`} aria-label={`Call ${mobile}`}><span aria-hidden="true">↗</span> Call</a>
                    <a className="whatsapp-link" href={`https://wa.me/91${mobile}`}>WhatsApp <span aria-hidden="true">↗</span></a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
