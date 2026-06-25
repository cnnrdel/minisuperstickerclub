import FileManager from '../components/layout/FileManager';
import './ContentPage.css';

const timeline = [
  { year: '2018', text: 'The concept launches with 8 artists from 5 countries. Nine original members revealed in October: Anna Cattish, borutanext5, Christy Frisby, Mel Tow, MILKBBI, Minipete, Monan, Otokonokoto, and Yue Wu.' },
  { year: '2019', text: 'Soft launch event sells over 1,000 stickers. Permanent shop opens in December with 19 designs. Monanbear joins as exclusive US stockist.' },
  { year: '2020', text: 'Brand expands into new categories (keychains, washi tape) and brand partnerships. Tagline adopted: "My place to be depends on you."' },
  { year: '2021', text: 'Additional artists join. Membership grows to 15+ members across multiple continents.' },
  { year: '2023', text: '"Our House" interactive net art piece launches. Artist interview series begins.' },
  { year: '2024', text: 'UOU___CUTE joins as newest featured artist. Blythe × MILKBBI collab restocks.' },
];

export default function About() {
  return (
    <FileManager title="ABOUT">
      <div className="content-page">
        <h1 className="content-page__title">miniSUPER Sticker Club</h1>
        <p className="content-page__lead">
          Online shop featuring exclusive designs from a curated group of international artists.
          Established in 2018 by Justin Wallis / MILKBBI.
        </p>
        <p className="content-page__body">
          Our mission is to give artists an opportunity to explore their creativity and extend
          their reach, while bringing that creativity into daily lives through stickers —
          tiny portable artwork.
        </p>

        <h2 className="content-page__h2">Timeline</h2>
        {timeline.map((t) => (
          <div key={t.year} className="timeline-row">
            <span className="timeline-row__year">{t.year}</span>
            <p className="timeline-row__text">{t.text}</p>
          </div>
        ))}

        <h2 className="content-page__h2">Contact</h2>
        <p className="content-page__body">
          <a href="mailto:hello@minisupersticker.club" className="content-link">
            hello@minisupersticker.club
          </a>
          <br />Response within 48 hours.
        </p>
      </div>
    </FileManager>
  );
}
