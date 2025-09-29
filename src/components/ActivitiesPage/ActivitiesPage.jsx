import React, { useState } from 'react';
import './ActivitiesPage.css';
import ActivityCard from '../ActivityCard/ActivityCard';
import { Search, Plus } from 'lucide-react';

export default function ActivitiesPage ({ activities, onAddActivity, onEditActivity, onDeleteActivity })  {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || activity.type === filter;
    return matchesSearch && matchesFilter;
  });

  const weeklyActivities = activities.filter(a => a.type === 'weekly').length;
  const futureActivities = activities.filter(a => a.type === 'future').length;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Activities</h1>
        <p className="page-subtitle">Manage weekly and future organizational activities</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{activities.length}</div>
          <div className="stat-label">Total Activities</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{weeklyActivities}</div>
          <div className="stat-label">Weekly Activities</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{futureActivities}</div>
          <div className="stat-label">Future Activities</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ flex: 1, marginBottom: 0 }}>
          <Search className="search-icon" size={20} />
          <input
            type="text"
            className="search-input"
            placeholder="Search activities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="form-select" 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          style={{ width: 'auto', minWidth: '150px' }}
        >
          <option value="all">All Activities</option>
          <option value="weekly">Weekly</option>
          <option value="future">Future</option>
        </select>
      </div>

      <button className="add-btn" onClick={onAddActivity}>
        <Plus size={20} />
        Add New Activity
      </button>

      <div className="activities-list">
        {filteredActivities.map(activity => (
          <ActivityCard 
            key={activity.id} 
            activity={activity} 
            onEdit={() => onEditActivity(activity)}
            onDelete={() => onDeleteActivity(activity.id)}
          />
        ))}
      </div>
    </div>
  );
};