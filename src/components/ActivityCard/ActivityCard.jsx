import "./ActivityCard.css";
import { Edit, Trash2 } from "lucide-react";

export default function ActivityCard  ({ activity, onEdit, onDelete }) {
  return (
    <div className="activity-card">
      <div className="activity-header">
        <div>
          <div className="activity-title">{activity.title}</div>
          <div className="activity-date">📅 {activity.date} at {activity.time}</div>
          <div className={`badge ${activity.type === 'weekly' ? 'member' : 'first-timer'}`}>
            {activity.type === 'weekly' ? 'Weekly' : 'Future Event'}
          </div>
        </div>
        <div className="activity-actions">
          <button className="action-btn edit" onClick={onEdit}>
            <Edit size={16} />
          </button>
          <button className="action-btn delete" onClick={onDelete}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="activity-description">{activity.description}</div>
    </div>
  );
};