import React, { useState } from 'react';
import './FirstTimersPage.css';
import MemberCard from '../MemberCard/MemberCard';
import { Search } from 'lucide-react';

export default function FirstTimersPage ({ members, onEditMember, onDeleteMember }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">First Timers</h1>
        <p className="page-subtitle">New members who joined recently</p>
      </div>

      <div className="welcome-banner">
        <div className="welcome-title">Welcome to our organization! 🎉</div>
        <div className="welcome-text">We're excited to have you join our community</div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{members.length}</div>
          <div className="stat-label">Total First Timers</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{members.filter(m => {
            const joinDate = new Date(m.joinDate);
            const thisMonth = new Date();
            return joinDate.getMonth() === thisMonth.getMonth() && joinDate.getFullYear() === thisMonth.getFullYear();
          }).length}</div>
          <div className="stat-label">This Month</div>
        </div>
      </div>

      <div className="search-bar">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          className="search-input"
          placeholder="Search first timers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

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