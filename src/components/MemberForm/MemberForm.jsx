import React, { useState } from 'react';
import { X } from 'lucide-react';
import './MemberForm.css';

export default function MemberForm ({ member, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: member?.name || '',
    role: member?.role || '',
    email: member?.email || '',
    phone: member?.phone || '',
    isFirstTimer: member?.isFirstTimer || false,
    joinDate: member?.joinDate || new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <>
      <div className="modal-header">
        <h2 className="modal-title">{member ? 'Edit Member' : 'Add New Member'}</h2>
        <button className="close-btn" onClick={onCancel}>
          <X />
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-input"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Role</label>
          <input
            type="text"
            className="form-input"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-input"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Phone</label>
          <input
            type="tel"
            className="form-input"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Join Date</label>
          <input
            type="date"
            className="form-input"
            value={formData.joinDate}
            onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">
            <input
              type="checkbox"
              checked={formData.isFirstTimer}
              onChange={(e) => setFormData({ ...formData, isFirstTimer: e.target.checked })}
              style={{ marginRight: '0.5rem' }}
            />
            First Timer
          </label>
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {member ? 'Update' : 'Add'} Member
          </button>
        </div>
      </form>
    </>
  );
};