import React, { useState } from 'react';
import { X } from 'lucide-react';
import './ActivityForm.css'; 

export default function ActivityForm ({ activity, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: activity?.title || '',
    date: activity?.date || '',
    time: activity?.time || '',
    description: activity?.description || '',
    type: activity?.type || 'weekly'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <>
      <div className="modal-header">
        <h2 className="modal-title">{activity ? 'Edit Activity' : 'Add New Activity'}</h2>
        <button className="close-btn" onClick={onCancel}>
          <X />
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-input"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Date</label>
          <input
            type="date"
            className="form-input"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Time</label>
          <input
            type="time"
            className="form-input"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Type</label>
          <select
            className="form-select"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            required
          >
            <option value="weekly">Weekly Activity</option>
            <option value="future">Future Event</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-textarea"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {activity ? 'Update' : 'Add'} Activity
          </button>
        </div>
      </form>
    </>
  );
};