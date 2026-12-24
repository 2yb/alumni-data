'use client';
export default function Error() {
  return (
    <main className="login-page">
      <div className="login-card">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">J</span>
          <span><strong>JNV Alumni Data</strong><small>Our community, connected</small></span>
        </div>
        <div className="login-heading">
          <span className="eyebrow">SOMETHING WENT WRONG</span>
          <h1>Could not load the list.</h1>
          <p>Check your network and try again.</p>
        </div>
        <button className="primary-button" onClick={() => location.reload()}>Try again <span aria-hidden="true">&rarr;</span></button>
      </div>
    </main>
  );
}
