import { login, logout } from './actions';
import { getRows, loggedIn } from './auth';
import List from './List';

export default async function Page({ searchParams }: { searchParams: Promise<{ wrong?: string }> }) {
  if (!(await loggedIn())) {
    const { wrong } = await searchParams;
    return (
      <main className="login-page">
        <div className="login-card">
          <div className="brand brand-login">
            <span className="brand-mark" aria-hidden="true">J</span>
            <span><strong>JNV Alumni Data</strong><small>Our community, connected</small></span>
          </div>
          <div className="login-heading">
            <span className="eyebrow">ALUMNI DIRECTORY</span>
            <h1>Welcome back.</h1>
            <p>A little closer to the people and memories that shaped us.</p>
          </div>
          <form action={login} className="login-form">
            <label htmlFor="password">Directory password</label>
            <input id="password" type="password" name="password" placeholder="Enter your password" required />
            {wrong && <p className="form-error" role="alert">Wrong password. Try again.</p>}
            <button type="submit" className="primary-button">Open directory <span aria-hidden="true">&rarr;</span></button>
          </form>
          <p className="login-note">For the JNV alumni community</p>
        </div>
      </main>
    );
  }
  const rows = await getRows();
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">J</span>
            <span><strong>JNV Alumni Data</strong><small>Our community, connected</small></span>
          </div>
          <form action={logout}><button className="logout-button" type="submit">Log out <span aria-hidden="true">&rarr;</span></button></form>
        </div>
      </header>
      <main className="directory">
        <div className="directory-intro">
          <span className="eyebrow"><span className="status-dot" aria-hidden="true" /> THE ALUMNI NETWORK</span>
          <h1>JNV Alumni Data<span className="heading-accent">.</span></h1>
          <p>Reconnect with familiar faces and discover where life has taken your fellow alumni.</p>
        </div>
        <List rows={rows.reverse()} />
        <footer className="site-footer"><span>JNV Alumni Data</span><span>Once a Navodayan, always a Navodayan.</span></footer>
      </main>
    </>
  );
}
