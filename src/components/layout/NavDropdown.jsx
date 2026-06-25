import { useState, useRef, useEffect } from 'react';

export default function NavDropdown({ label, icon, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div
      ref={ref}
      className={`nav-dropdown${open ? ' nav-dropdown--open' : ''}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="nav-dropdown__trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {icon && <span className="nav-icon">{icon}</span>}
        {label}
        <span className="nav-dropdown__caret">▾</span>
      </button>
      <div className="nav-dropdown__panel" role="menu">
        {children}
      </div>
    </div>
  );
}
