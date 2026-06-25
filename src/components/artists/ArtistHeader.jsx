import './ArtistHeader.css';

export default function ArtistHeader({ artist }) {
  const { displayName, fullName, location, bio, clients, initials, color } = artist;

  return (
    <div className="artist-header">
      <div className="artist-header__inner">
        <div className="artist-header__portrait" style={{ background: color }}>
          <span className="artist-header__initials">{initials}</span>
        </div>
        <div className="artist-header__info">
          <h1 className="artist-header__name">{displayName}</h1>
          {fullName && fullName !== displayName && (
            <p className="artist-header__fullname">{fullName}</p>
          )}
          {location && <p className="artist-header__location">📍 {location}</p>}
          <p className="artist-header__bio">{bio}</p>
          {clients && clients.length > 0 && (
            <p className="artist-header__clients">
              <strong>Clients:</strong> {clients.join(', ')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
