import { Search, Plus, } from 'lucide-react';
import { useState } from 'react';
import './MembersPage.css';
import MemberCard from '../MemberCard/MemberCard';

export default function MembersPage ({ members, onAddMember, onEditMember, onDeleteMember }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalMembers = members.length;
  const firstTimers = members.filter(m => m.isFirstTimer).length;
  const regularMembers = totalMembers - firstTimers;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">All Members</h1>
        <p className="page-subtitle">Manage your organization's member directory</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{totalMembers}</div>
          <div className="stat-label">Total Members</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{firstTimers}</div>
          <div className="stat-label">First Timers</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{regularMembers}</div>
          <div className="stat-label">Regular Members</div>
        </div>
      </div>

      <div className="search-bar">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          className="search-input"
          placeholder="Search members by name, role, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <button className="add-btn" onClick={onAddMember}>
        <Plus size={20} />
        Add New Member
      </button>

      <div className="cards-grid">
        {filteredMembers.map(member => (
          <MemberCard 
            key={member.id} 
            member={member} 
            onEdit={() => onEditMember(member)}
            onDelete={() => onDeleteMember(member.id)}
          />
        ))}
      </div>
    </div>
  );
};
