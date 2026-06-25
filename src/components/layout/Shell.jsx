import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import StatusBar from './StatusBar';
import './Shell.css';

export default function Shell() {
  return (
    <div className="os-shell">
      <TopBar />
      <div className="os-body">
        <Outlet />
      </div>
      <StatusBar />
    </div>
  );
}
