import FileManager from '../components/layout/FileManager';
import './ContentPage.css';

export default function OurHouse() {
  return (
    <FileManager title="OUR HOUSE">
      <div className="content-page">
        <h1 className="content-page__title">🏠 Our House</h1>
        <p className="content-page__lead">An interactive net art piece — a cozy corner of the web.</p>
        <p className="content-page__body">
          Our House is a space to slow down and exist together on the internet.
          A place where miniSUPER members and fans can rest, explore, and feel at home.
        </p>
        <div style={{
          width: '100%',
          maxWidth: '480px',
          border: '1px solid var(--os-border)',
          background: 'var(--os-panel)',
          padding: '3rem 2rem',
          textAlign: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--os-text-muted)',
          lineHeight: '2',
        }}>
          <p>🌿&nbsp;&nbsp;🪟&nbsp;&nbsp;✦</p>
          <p style={{ margin: '1rem 0', fontSize: '1rem' }}>Welcome home ♥</p>
          <p>🐱&nbsp;&nbsp;📚&nbsp;&nbsp;🪔</p>
        </div>
      </div>
    </FileManager>
  );
}
