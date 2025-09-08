import { Users, UserPlus, Calendar, Menu, X, Search, Plus, Edit, Trash2 } from 'lucide-react';
import './Header.css';

export default function Header({ activeTab, setActiveTab, isNavOpen, setIsNavOpen }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">OrgDirectory</div>
        <button className="nav-toggle" onClick={() => setIsNavOpen(!isNavOpen)}>
          {isNavOpen ? <X /> : <Menu />}
        </button>
        <nav className={`nav ${isNavOpen ? 'open' : ''}`}>
          <div 
            className={`nav-item ${activeTab === 'members' ? 'active' : ''}`}
            onClick={() => { setActiveTab('members'); setIsNavOpen(false); }}
          >
            <Users size={20} />
            All Members
          </div>
          <div 
            className={`nav-item ${activeTab === 'first-timers' ? 'active' : ''}`}
            onClick={() => { setActiveTab('first-timers'); setIsNavOpen(false); }}
          >
            <UserPlus size={20} />
            First Timers
          </div>
          <div 
            className={`nav-item ${activeTab === 'activities' ? 'active' : ''}`}
            onClick={() => { setActiveTab('activities'); setIsNavOpen(false); }}
          >
            <Calendar size={20} />
            Activities
          </div>
        </nav>
      </div>
    </header>
  );
}