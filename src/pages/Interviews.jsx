import FileManager from '../components/layout/FileManager';
import { interviews } from '../data/interviews';
import './ContentPage.css';

const CDN = 'https://cdn.shopify.com/s/files/1/0121/0810/3738/';

export default function Interviews() {
  return (
    <FileManager title="INTERVIEWS">
      <div className="content-page">
        <h1 className="content-page__title">Artist Interviews</h1>
        <p className="content-page__body">In conversation with the artists behind the stickers.</p>
        <div className="interview-list">
          {interviews.map((item) => (
            <article key={item.id} className="interview-item">
              <div className="interview-item__cover" style={{ background: item.color }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'rgba(0,0,0,0.25)' }}>
                  {item.artistDisplay.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="interview-item__body">
                <time className="interview-item__date">
                  {new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </time>
                <p className="interview-item__title">{item.title}</p>
                <p className="interview-item__excerpt">{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </FileManager>
  );
}
