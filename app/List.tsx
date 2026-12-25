'use client';
import { useState } from 'react';

const PAGE_SIZE = 10;

export default function List({ rows }: { rows: string[][] }) {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const shown = rows.filter(r => r.join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  const pageCount = Math.ceil(shown.length / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const pageStart = Math.max(1, Math.min(currentPage - 2, pageCount - 4));
  const pageNumbers = Array.from({ length: Math.min(pageCount, 5) }, (_, i) => pageStart + i);
  const pageRows = shown.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  return (
    <section className="directory-content" aria-labelledby="directory-heading">
      <div className="directory-toolbar">
        <div>
          <h2 id="directory-heading">The directory</h2>
          <p aria-live="polite">{shown.length} of {rows.length} alumni</p>
        </div>
        <div className="search-wrap">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
          <input type="search" value={q} onChange={e => { setQ(e.target.value); setPage(1); }} placeholder="Search name, batch or city" aria-label="Search alumni" />
        </div>
      </div>
      {rows.length === 0 ? (
        <div className="empty-state"><span aria-hidden="true">✦</span><h3>No alumni records yet.</h3><p>Alumni will appear here once they are added to the directory.</p></div>
      ) : shown.length === 0 ? (
        <div className="empty-state"><span aria-hidden="true">⌕</span><h3>No matching alumni found.</h3><p>Try a different name, batch, or city.</p><button type="button" onClick={() => { setQ(''); setPage(1); }}>Clear search</button></div>
      ) : (
        <>
        <div className="table-wrap" role="region" aria-label="Alumni directory table" tabIndex={0}>
          <table className="alumni-table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Batch</th>
                <th scope="col">Mobile</th>
                <th scope="col">Job</th>
                <th scope="col">City</th>
                <th scope="col">Father</th>
                <th scope="col">Email</th>
                <th scope="col">Address</th>
                <th scope="col">Message</th>
                <th scope="col">Submitted</th>
                <th scope="col">Contact</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map(([time, name, year, mobile, job, city, father, email, address, memory], i) => (
                <tr key={`${time}-${mobile}-${i}`}>
                  <th scope="row">{name || 'Alumnus'}</th>
                  <td>{year || '—'}</td>
                  <td>{mobile || '—'}</td>
                  <td>{job || '—'}</td>
                  <td>{city || '—'}</td>
                  <td>{father || '—'}</td>
                  <td>{email ? <a href={`mailto:${email}`}>{email}</a> : '—'}</td>
                  <td>{address || '—'}</td>
                  <td className="table-message">{memory || '—'}</td>
                  <td>{time || '—'}</td>
                  <td>
                    {mobile ? <div className="table-actions"><a href={`tel:${mobile}`} aria-label={`Call ${mobile}`}>Call</a><a href={`https://wa.me/91${mobile}`}>WhatsApp</a></div> : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <nav className="pagination" aria-label="Alumni pages">
          <button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button>
          {pageNumbers.map(number => (
            <button type="button" key={number} aria-label={`Page ${number}`} aria-current={number === currentPage ? 'page' : undefined} onClick={() => setPage(number)}>{number}</button>
          ))}
          <button type="button" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>Next</button>
          <span aria-live="polite">Page {currentPage} of {pageCount}</span>
        </nav>
        </>
      )}
    </section>
  );
}
