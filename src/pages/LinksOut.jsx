import FileManager from '../components/layout/FileManager';
import { creatorLinks, webTools } from '../data/links';
import './ContentPage.css';

export default function LinksOut() {
  return (
    <FileManager title="LINKS OUT">
      <div className="content-page" style={{ maxWidth: '720px' }}>
        <h1 className="content-page__title">Links Out</h1>
        <p className="content-page__body">A curated directory of people and places we love on the web.</p>

        <h2 className="content-page__h2">Web Tools</h2>
        <table className="links-table">
          <thead>
            <tr><th>Name</th><th>Description</th></tr>
          </thead>
          <tbody>
            {webTools.map((t) => (
              <tr key={t.name}>
                <td><a href={t.url} target="_blank" rel="noopener noreferrer">{t.name}</a></td>
                <td>{t.description}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="content-page__h2">Artists & Collaborators</h2>
        <table className="links-table">
          <thead>
            <tr><th>Name</th><th>Role</th><th>Location</th></tr>
          </thead>
          <tbody>
            {creatorLinks.map((c) => (
              <tr key={c.name}>
                <td>
                  {c.url !== '#'
                    ? <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a>
                    : c.name}
                </td>
                <td>{c.role}</td>
                <td>{c.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FileManager>
  );
}
