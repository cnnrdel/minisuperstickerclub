import { useState, useEffect } from 'react';
import './AnnouncementBanner.css';

export default function AnnouncementBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem('bannerDismissed')) {
      setVisible(false);
    }
  }, []);

  function dismiss() {
    sessionStorage.setItem('bannerDismissed', '1');
    setVisible(false);
  }

  if (!visible) return null;

  const text =
    'IMPORTANT: all orders placed after May 4th will ship after May 16th  •  US shipping $3.98 flat rate  •  FREE over $35  •  International shipping available  •  ';

  return (
    <div className="announcement-banner">
      <div className="announcement-marquee">
        <span>{text.repeat(4)}</span>
      </div>
      <button className="announcement-close" onClick={dismiss} aria-label="Close announcement">
        ✕
      </button>
    </div>
  );
}
