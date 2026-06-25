import { useState, useEffect } from 'react';
import './StatusBar.css';

function Clock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    function tick() {
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          second: '2-digit',
          timeZoneName: 'short',
        })
      );
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <span>{time}</span>;
}

export default function StatusBar() {
  return (
    <footer className="os-statusbar">
      <span>Welcome to miniSUPER</span>
      <Clock />
    </footer>
  );
}
